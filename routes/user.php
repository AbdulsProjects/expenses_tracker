<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;

Route::post('/register', [UserController::class, 'register']);
Route::post('/login', [UserController::class, 'login']);
Route::post('/logout', [UserController::class, 'logout']);
Route::put('/monthly_budget', [UserController::class, 'editMonthlyBudget']);
Route::get('/csrf-token', [UserController::class, 'getCsrfToken']);