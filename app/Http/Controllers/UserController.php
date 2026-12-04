<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function register(Request $request) {
        $fields = $request->validate([
            "username" => ["required", "max:15"],
            "password" => "required"
        ]);
        
        $fields["password"] = bcrypt($fields["password"]);
        User::create($fields);

        return "test";
    }
}
