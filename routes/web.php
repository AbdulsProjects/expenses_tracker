<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::inertia('/login', 'login/login')->name('login');
Route::inertia('/register', 'register/register')->name('register');

Route::prefix('user')->group(base_path('routes/user.php'));