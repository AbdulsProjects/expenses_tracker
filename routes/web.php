<?php

use App\Http\Middleware\AuthMiddleware;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::withoutMiddleware([AuthMiddleware::class])->group(function () {
    Route::inertia('/login', 'login/login')->name('login')->withoutMiddleware([AuthMiddleware::class]);
    Route::inertia('/register', 'register/register')->name('register')->withoutMiddleware([AuthMiddleware::class]);
    Route::prefix('user')->group(base_path('routes/user.php'));
});

// Route::prefix('user')->withoutMiddleware([AuthMiddleware::class])->group(base_path('routes/user.php'));