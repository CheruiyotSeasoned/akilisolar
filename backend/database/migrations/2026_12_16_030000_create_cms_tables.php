<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The Chagika CMS schema. One migration so the whole content model can be
 * read in one place; the site has a single editorial team, not a plugin
 * ecosystem, so there is nothing to be gained from splitting it up.
 */
return new class extends Migration
{
    public function up(): void
    {
        // Shared taxonomy. `kind` keeps product, project and post categories
        // in one table without letting them bleed into each other's pickers.
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('kind')->default('product')->index();
            $table->string('name');
            $table->string('slug');
            $table->text('body')->nullable();
            $table->unsignedInteger('position')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();

            $table->unique(['kind', 'slug']);
        });

        // Hardware we stock: panels, inverters, cold rooms, Itel Power units,
        // solar appliances. `price` stays a string because much of the
        // catalogue is quoted on request rather than carrying a shelf price.
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('variant')->nullable();
            $table->text('description')->nullable();
            $table->string('price')->nullable();
            $table->string('image')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
        });

        // The solution cards on the homepage and in the Solutions menu.
        Schema::create('solutions', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('blurb')->nullable();
            $table->string('href')->nullable();
            $table->string('image')->nullable();
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
        });

        // Delivered work, shown on /portfolio.
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('location')->nullable();
            $table->string('spec')->nullable();
            $table->text('body')->nullable();
            $table->string('image')->nullable();
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
        });

        // Solar Pulse posts.
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('label')->nullable();      // "Nairobi Convention", "Active", ...
            $table->string('date_label')->nullable(); // "Feb 26", "Ongoing", ...
            $table->text('excerpt')->nullable();
            $table->longText('body')->nullable();
            $table->string('image')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('role')->nullable();
            $table->string('dept')->nullable();
            $table->text('bio')->nullable();
            $table->string('photo')->nullable();
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
        });

        // Survey requests and contact-form submissions from the site.
        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('service')->nullable();
            $table->string('location')->nullable();
            $table->text('message')->nullable();
            $table->string('source')->default('website');
            $table->string('status')->default('new')->index(); // new | in_progress | quoted | won | closed
            $table->text('notes')->nullable();
            $table->timestamp('read_at')->nullable();
            $table->string('ip')->nullable();
            $table->timestamps();
        });

        // Company details and anything else the site reads as a single value.
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->string('group')->default('general')->index();
            $table->string('label');
            $table->text('value')->nullable();
            $table->string('type')->default('text'); // text | textarea | url | email | tel
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('settings');
        Schema::dropIfExists('enquiries');
        Schema::dropIfExists('team_members');
        Schema::dropIfExists('posts');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('solutions');
        Schema::dropIfExists('products');
        Schema::dropIfExists('categories');
    }
};
