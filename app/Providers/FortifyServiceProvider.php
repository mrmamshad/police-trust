<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;
use Laravel\Fortify\Fortify;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Laravel\Fortify\Contracts\LoginResponse;

class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Fortify::twoFactorChallengeView(fn () => Inertia::render('auth/two-factor-challenge'));
        Fortify::confirmPasswordView(fn () => Inertia::render('auth/confirm-password'));

        RateLimiter::for('two-factor', function (Request $request) {
            return Limit::perMinute(5)->by($request->session()->get('login.id'));
        });

        // Custom auth: username entered in the Email field; for non-admins the password must equal mobile_number.
        // Admins continue to use their normal (hashed) password.
        Fortify::authenticateUsing(function (Request $request) {
            $identifier = (string) $request->input('email'); // can be username/email/mobile
            $password = (string) $request->input('password');

            // Resolve user by username first, then email, then mobile
            $user = User::where('username', $identifier)->first()
                ?: User::where('email', $identifier)->first()
                ?: User::where('mobile_number', $identifier)->first();

            if (! $user || ! $user->is_active) {
                return null;
            }

            // Admins: require hashed password. Others: require mobile_number as password.
            if ($user->hasRole('admin')) {
                if (Hash::check($password, $user->password)) return $user;
            } else {
                if ($password === (string) $user->mobile_number) return $user;
            }

            return null;
        });

        // Redirect after login: admin -> /dashboard, others -> /user-dashboard
        $this->app->singleton(LoginResponse::class, function () {
            return new class implements LoginResponse {
                public function toResponse($request)
                {
                    $user = $request->user();
                    $target = ($user && $user->hasRole('admin')) ? '/dashboard' : '/user-dashboard';
                    return redirect()->intended($target);
                }
            };
        });
    }
}
