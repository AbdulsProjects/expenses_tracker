<?php

use App\Http\Controllers\ExpenseController;

Route::post('add', [ExpenseController::class, 'add']);
Route::get('get', [ExpenseController::class, 'get']);