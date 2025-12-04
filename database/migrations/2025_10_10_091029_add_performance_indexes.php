<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Add indexes for commonly queried columns to improve performance
        
        // Trust Reasons table
        Schema::table('trust_reasons', function (Blueprint $table) {
            $table->index(['is_active', 'order'], 'idx_trust_reasons_active_order');
        });

        // Core Offerings table
        Schema::table('core_offerings', function (Blueprint $table) {
            $table->index(['is_active', 'order'], 'idx_core_offerings_active_order');
        });

        // Notable Projects table
        Schema::table('notable_projects', function (Blueprint $table) {
            $table->index(['is_active', 'order'], 'idx_notable_projects_active_order');
        });

        // Blog Posts table
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->index(['is_active', 'published_at'], 'idx_blog_posts_active_published');
            $table->index(['is_active', 'order'], 'idx_blog_posts_active_order');
        });

        // Achievements table
        Schema::table('achievements', function (Blueprint $table) {
            $table->index(['is_active', 'order'], 'idx_achievements_active_order');
        });

        // Projects table
        Schema::table('projects', function (Blueprint $table) {
            $table->index(['is_active', 'status'], 'idx_projects_active_status');
            $table->index(['is_active', 'order'], 'idx_projects_active_order');
            $table->index(['status', 'is_active'], 'idx_projects_status_active');
        });

        // Profiles table
        Schema::table('profiles', function (Blueprint $table) {
            $table->index(['is_active', 'order'], 'idx_profiles_active_order');
        });

        // Appointments table
        Schema::table('appointments', function (Blueprint $table) {
            $table->index(['created_at'], 'idx_appointments_created');
            $table->index(['status'], 'idx_appointments_status');
        });

        // Users table
        Schema::table('users', function (Blueprint $table) {
            $table->index(['is_admin'], 'idx_users_admin');
            $table->index(['email_verified_at'], 'idx_users_verified');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Drop indexes in reverse order
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex('idx_users_verified');
            $table->dropIndex('idx_users_admin');
        });

        Schema::table('appointments', function (Blueprint $table) {
            $table->dropIndex('idx_appointments_status');
            $table->dropIndex('idx_appointments_created');
        });

        Schema::table('profiles', function (Blueprint $table) {
            $table->dropIndex('idx_profiles_active_order');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->dropIndex('idx_projects_status_active');
            $table->dropIndex('idx_projects_active_order');
            $table->dropIndex('idx_projects_active_status');
        });

        Schema::table('achievements', function (Blueprint $table) {
            $table->dropIndex('idx_achievements_active_order');
        });

        Schema::table('blog_posts', function (Blueprint $table) {
            $table->dropIndex('idx_blog_posts_active_order');
            $table->dropIndex('idx_blog_posts_active_published');
        });

        Schema::table('notable_projects', function (Blueprint $table) {
            $table->dropIndex('idx_notable_projects_active_order');
        });

        Schema::table('core_offerings', function (Blueprint $table) {
            $table->dropIndex('idx_core_offerings_active_order');
        });

        Schema::table('trust_reasons', function (Blueprint $table) {
            $table->dropIndex('idx_trust_reasons_active_order');
        });
    }
};