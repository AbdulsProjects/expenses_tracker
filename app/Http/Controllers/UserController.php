<?php

namespace App\Http\Controllers;

use Illuminate\Validation\Rule;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    //Registering a user
    public function register(Request $request) {
        $fields = $request->validate([
            "username" => ["required", "max:15", Rule::unique("users", "username")],
            "password" => "required"
        ]);

        $fields["password"] = bcrypt($fields["password"]);
        auth()->guard()->login(User::create($fields));

        return redirect('/');
    }

    //Logging a user out
    public function logout() {
        auth()->guard()->logout();
        return redirect('/');
    }
}
