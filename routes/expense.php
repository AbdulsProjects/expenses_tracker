<?php

use App\Http\Controllers\ExpenseController;

Route::post('add', [ExpenseController::class, 'add']);
Route::get('get', [ExpenseController::class, 'get']);
Route::put('edit/{expense}', [ExpenseController::class, 'edit']);
Route::delete('delete/{expense}', [ExpenseController::class, 'delete']);