<?php

namespace App\Http\Controllers;

use Illuminate\Validation\Rule;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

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

    //Logging a user in
    public function login(Request $request) {
        $fields = $request->validate([
            "username" => "required",
            "password" => "required"
        ]);

        if (auth()->guard()->attempt($fields)) {
            $request->session()->regenerate();
            return redirect('/');
        } else {
            throw ValidationException::withMessages(["401" => "Invalid credentials"]);
        };
    }

    //Logging a user out
    public function logout() {
        auth()->guard()->logout();
        return redirect('/');
    }

    //Updating the monthly budget
    public function editMonthlyBudget(Request $request) {
        $fields = $request->validate([
            "monthlyBudget" => ["required", "numeric"]
        ]);

        auth()->guard()->user()->update(["monthly_budget" => $fields["monthlyBudget"]]);
    }

    public function getCsrfToken() {
        return response()->json(["csrfToken" => csrf_token()]);
    }
}
