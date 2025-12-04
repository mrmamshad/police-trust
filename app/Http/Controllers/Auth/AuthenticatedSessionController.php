<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;
use Laravel\Fortify\Features;
use App\Models\User;

class AuthenticatedSessionController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => $request->session()->get('status'),
        ]);
    }
    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $credentials = $request->only(['email', 'password']);
        $identifier = (string) ($credentials['email'] ?? '');
        $password = (string) ($credentials['password'] ?? '');

        // Find user by username, email, or mobile number
        $user = User::where('username', $identifier)->first()
            ?: User::where('email', $identifier)->first()
            ?: User::where('mobile_number', $identifier)->first();

        if (! $user || ! $user->is_active) {
            return back()->withErrors(['email' => __('These credentials do not match our records.')])->onlyInput('email');
        }

        $isAdmin = method_exists($user, 'hasRole') ? $user->hasRole('admin') : false;

        // Normalize inputs
        $passRaw = trim((string) $password);
        $mobileRaw = trim((string) $user->mobile_number);
        $passDigits = preg_replace('/\D+/', '', $passRaw);
        $mobileDigits = preg_replace('/\D+/', '', $mobileRaw);

        // Password rules
        $valid = $isAdmin
            ? Hash::check($passRaw, $user->password) // admins: hashed password only
            : (
                // Non-admins: allow mobile as password (raw or digits-only) OR hashed password
                ($passRaw !== '' && $mobileRaw !== '' && ($passRaw === $mobileRaw || $passDigits === $mobileDigits))
                || Hash::check($passRaw, $user->password)
            );

        if (! $valid) {
            return back()->withErrors(['email' => __('These credentials do not match our records.')])->onlyInput('email');
        }

        // Two-factor flow (if enabled)
        if (Features::enabled(Features::twoFactorAuthentication()) && $user->hasEnabledTwoFactorAuthentication()) {
            $request->session()->put([
                'login.id'   => $user->getKey(),
                'login.remember' => $request->boolean('remember'),
            ]);
            return to_route('two-factor.login');
        }

        // Log the user in
        Auth::login($user, $request->boolean('remember'));
        $request->session()->regenerate();

        // Redirect based on role
        $target = $isAdmin ? '/dashboard' : '/user-dashboard';
        return redirect()->intended($target);
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
