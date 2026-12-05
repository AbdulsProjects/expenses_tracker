<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property int $user_id
 * @property string $name
 * @property string $category
 * @property double $amount
 * @property Carbon $date
 */
#[Fillable(['name', 'category', 'amount', 'date', 'user_id'])]

class Expense extends Model
{
    //
}
