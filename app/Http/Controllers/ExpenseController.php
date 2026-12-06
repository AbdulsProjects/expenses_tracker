<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use Illuminate\Http\Request;

class ExpenseController extends Controller
{
    public function add(Request $request) {

        $fields = $request->validate([
            "name" => "required",
            "category" => ["required", "in:Bills,Eating Out,Leisure,Groceries,Health & Beauty,Home,Shopping,Transport,Misc"],
            "amount" => ["required", "numeric"],
            "date" => ["required", "date"]
        ]);

        $fields["name"] = strip_tags($fields["name"]);
        $fields["category"] = strip_tags($fields["category"]);
        $fields["user_id"] = auth()->guard()->id();
        $newRow = Expense::create($fields);

        // Returning the row that was just added so the client can append to the table
        return response()->json([
            "id" => $newRow["id"],
            "name" => $newRow["name"],
            "category" => $newRow["category"],
            "amount" => $newRow["amount"],
            "date" => $newRow["date"]
        ]);
    }

    public function get(Request $request) {
        $fields = $request->validate([
            "from" => ["required", "date"],
            "to" => ["required", "date"]
        ]);

        return response()->json(auth()->user()->expenses()->where("date", '>=', $fields["from"])->where("date", '<=', $fields["to"])->get(['id', 'name', 'category', 'amount', 'date']));
    }

    public function edit(Expense $expense, Request $request) {
        if (auth()->guard()->id() !== $expense["user_id"]) {
            return response()->json("You cannot edit another user's expense", 403);
        }

        $fields = $request->validate([
            "name" => "required",
            "category" => ["required", "in:Bills,Eating Out,Leisure,Groceries,Health & Beauty,Home,Shopping,Transport,Misc"],
            "amount" => ["required", "numeric"],
            "date" => ["required", "date"]
        ]);

        $fields["name"] = strip_tags($fields["name"]);
        $fields["category"] = strip_tags($fields["category"]);

        $expense->update($fields);

        //Returning the updated row so the client can update. The row is returned as name & category get transformed, so the client could have mismatched values
        return response()->json([
            "id" => $expense["id"],
            "name" => $expense["name"],
            "category" => $expense["category"],
            "amount" => $expense["amount"],
            "date" => $expense["date"]
        ]);
    }

    public function delete(Expense $expense) {
        if (auth()->guard()->id() !== $expense["user_id"]) {
            return response()->json("You cannot delete another user's expense", 403);
        }
        $expense->delete();
    }
}