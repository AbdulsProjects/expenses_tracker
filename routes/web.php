<?php

use App\Http\Middleware\AuthMiddleware;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'home')->name('home');

Route::withoutMiddleware([AuthMiddleware::class])->group(function () {
    Route::inertia('/login', 'login/login')->name('login')->withoutMiddleware([AuthMiddleware::class]);
    Route::inertia('/register', 'register/register')->name('register')->withoutMiddleware([AuthMiddleware::class]);
    Route::prefix('user')->group(base_path('routes/user.php'));
});

Route::prefix('expense')->group(base_path('routes/expense.php'));