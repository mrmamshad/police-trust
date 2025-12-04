<?php

namespace App\Console\Commands;

use App\Services\CacheService;
use Illuminate\Console\Command;

class ClearSiteCache extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'cache:clear-site';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Clear all site-specific caches (trust reasons, blog posts, notable projects, etc.)';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Clearing site caches...');
        
        // Clear all model-related caches
        $models = ['trust_reasons', 'blog_posts', 'notable_projects', 'signature_projects', 'achievements', 'settings', 'site_settings'];
        
        foreach ($models as $model) {
            CacheService::clearModelCache($model);
            $this->line("✓ Cleared {$model} cache");
        }
        
        $this->info('All site caches cleared successfully!');
        
        return Command::SUCCESS;
    }
}
