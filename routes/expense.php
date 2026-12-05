<?php

use App\Http\Controllers\ExpenseController;

Route::post('add', [ExpenseController::class, 'add']);