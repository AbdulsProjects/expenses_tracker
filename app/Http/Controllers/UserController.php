<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserController extends Controller
{
    public function register(Request $request) {
        $fields = $request->validate([
            "username" => ["required", "max:15"],
            "password" => "required"
        ]);
        return "tesssst";
    }
}
