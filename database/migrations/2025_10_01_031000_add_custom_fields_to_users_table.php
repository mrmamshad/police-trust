<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('username')->nullable()->unique()->after('name');
            $table->string('mobile_number')->nullable()->after('email');
            $table->string('car_id')->nullable()->after('mobile_number');
            $table->date('registered_at')->nullable()->after('car_id');
            $table->boolean('is_active')->default(true)->after('registered_at');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['username','mobile_number','car_id','registered_at','is_active']);
        });
    }
};
