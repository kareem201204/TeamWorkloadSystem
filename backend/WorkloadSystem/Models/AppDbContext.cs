using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace WorkloadSystem.Models;

public partial class AppDbContext : DbContext
{
    public AppDbContext()
    {
    }

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<ChangeRequest> ChangeRequests { get; set; }

    public virtual DbSet<ComplexityLevel> ComplexityLevels { get; set; }

    public virtual DbSet<PriorityLevel> PriorityLevels { get; set; }

    public virtual DbSet<Role> Roles { get; set; }

    public virtual DbSet<Task> Tasks { get; set; }

    public virtual DbSet<TaskAcknowledgement> TaskAcknowledgements { get; set; }

    public virtual DbSet<TaskStatus> TaskStatuses { get; set; }

    public virtual DbSet<TaskWeightView> TaskWeightViews { get; set; }

    public virtual DbSet<Team> Teams { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public DbSet<TaskStatusHistory> TaskStatusHistories { get; set; }

    public virtual DbSet<WeeklyWorkloadView> WeeklyWorkloadViews { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=.\\SQLEXPRESS;Database=TeamWorkloadDB;Trusted_Connection=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<ChangeRequest>(entity =>
        {
            entity.HasKey(e => e.ChangeRequestId).HasName("PK__ChangeRe__AA1AE55FC77D08B0");

            entity.Property(e => e.ApprovedAt).HasColumnType("datetime");
            entity.Property(e => e.ChangeType)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.NewValue)
                .HasMaxLength(255)
                .IsUnicode(false);
            entity.Property(e => e.OldValue)
                .HasMaxLength(255)
                .IsUnicode(false);
            entity.Property(e => e.RequestedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Status)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasDefaultValue("Pending");

            entity.HasOne(d => d.ApprovedByUser).WithMany(p => p.ChangeRequestApprovedByUsers)
                .HasForeignKey(d => d.ApprovedByUserId)
                .HasConstraintName("FK__ChangeReq__Appro__6B24EA82");

            entity.HasOne(d => d.RequestedByUser).WithMany(p => p.ChangeRequestRequestedByUsers)
                .HasForeignKey(d => d.RequestedByUserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__ChangeReq__Reque__6A30C649");

            entity.HasOne(d => d.Task).WithMany(p => p.ChangeRequests)
                .HasForeignKey(d => d.TaskId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__ChangeReq__TaskI__693CA210");
        });

        modelBuilder.Entity<ComplexityLevel>(entity =>
        {
            entity.HasKey(e => e.ComplexityId).HasName("PK__Complexi__A9541F3A05CB1421");

            entity.Property(e => e.ComplexityName)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.Multiplier).HasColumnType("decimal(4, 2)");
        });

        modelBuilder.Entity<PriorityLevel>(entity =>
        {
            entity.HasKey(e => e.PriorityId).HasName("PK__Priority__D0A3D0BE2726F5D6");

            entity.Property(e => e.Multiplier).HasColumnType("decimal(4, 2)");
            entity.Property(e => e.PriorityName)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Role>(entity =>
        {
            entity.HasKey(e => e.RoleId).HasName("PK__Roles__8AFACE1A59609411");

            entity.Property(e => e.RoleName)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Task>(entity =>
        {
            entity.HasKey(e => e.TaskId).HasName("PK__Tasks__7C6949B177261A10");

            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Description).HasColumnType("text");
            entity.Property(e => e.Title)
                .HasMaxLength(200)
                .IsUnicode(false);

            entity.HasOne(d => d.AssignedUser).WithMany(p => p.TaskAssignedUsers)
                .HasForeignKey(d => d.AssignedUserId)
                .HasConstraintName("FK__Tasks__AssignedU__5BE2A6F2");

            entity.HasOne(d => d.Complexity).WithMany(p => p.Tasks)
                .HasForeignKey(d => d.ComplexityId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Tasks__Complexit__5EBF139D");

            entity.HasOne(d => d.CreatedByUser).WithMany(p => p.TaskCreatedByUsers)
                .HasForeignKey(d => d.CreatedByUserId)
                .HasConstraintName("FK__Tasks__CreatedBy__5CD6CB2B");

            entity.HasOne(d => d.Priority).WithMany(p => p.Tasks)
                .HasForeignKey(d => d.PriorityId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Tasks__PriorityI__5DCAEF64");

            entity.HasOne(d => d.Status).WithMany(p => p.Tasks)
                .HasForeignKey(d => d.StatusId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Tasks__StatusId__5FB337D6");
        });

        modelBuilder.Entity<TaskAcknowledgement>(entity =>
        {
            entity.HasKey(e => e.AcknowledgementId).HasName("PK__TaskAckn__46F396D8AACEBFD4");

            entity.Property(e => e.AcknowledgedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");

            entity.HasOne(d => d.Task).WithMany(p => p.TaskAcknowledgements)
                .HasForeignKey(d => d.TaskId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__TaskAckno__TaskI__6383C8BA");

            entity.HasOne(d => d.User).WithMany(p => p.TaskAcknowledgements)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__TaskAckno__UserI__6477ECF3");
        });

        modelBuilder.Entity<TaskStatus>(entity =>
        {
            entity.HasKey(e => e.StatusId).HasName("PK__TaskStat__C8EE206342EAF67E");

            entity.ToTable("TaskStatus");

            entity.Property(e => e.StatusName)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<TaskWeightView>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("TaskWeightView");

            entity.Property(e => e.ComplexityMultiplier).HasColumnType("decimal(4, 2)");
            entity.Property(e => e.FullName)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.PriorityMultiplier).HasColumnType("decimal(4, 2)");
            entity.Property(e => e.TaskWeight).HasColumnType("decimal(20, 4)");
            entity.Property(e => e.Title)
                .HasMaxLength(200)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Team>(entity =>
        {
            entity.HasKey(e => e.TeamId).HasName("PK__Teams__123AE799BA280B22");

            entity.Property(e => e.TeamName)
                .HasMaxLength(100)
                .IsUnicode(false);
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("PK__Users__1788CC4C15ABFD1D");

            entity.HasIndex(e => e.Email, "UQ__Users__A9D105340F075799").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Email)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.FullName)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.IsActive).HasDefaultValue(true);
            entity.Property(e => e.PasswordHash)
                .HasMaxLength(255)
                .IsUnicode(false);

            entity.HasOne(d => d.Role).WithMany(p => p.Users)
                .HasForeignKey(d => d.RoleId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Users__RoleId__5165187F");

            entity.HasOne(d => d.Team).WithMany(p => p.Users)
                .HasForeignKey(d => d.TeamId)
                .HasConstraintName("FK__Users__TeamId__52593CB8");
        });

        modelBuilder.Entity<WeeklyWorkloadView>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("WeeklyWorkloadView");

            entity.Property(e => e.FullName)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.WeeklyWorkload).HasColumnType("decimal(38, 4)");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
