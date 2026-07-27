<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\Course;


class AccountController extends Controller
{
    public function register(Request $request){

       $validator = Validator::make($request->all(), [
    'name' => 'required|string|min:5|max:50',

    'email' => [
        'required',
        'email:rfc,dns',
        'unique:users,email',
        'max:255'
    ],

    'password' => [
        'required',
        'string',
        'min:8',
        'max:20',
        'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/'
    ]
],[
    'email.email' => 'Please enter a valid email address.',
    'email.unique' => 'This email is already registered.',

    'password.min' => 'Password must be at least 8 characters.',
    'password.regex' => 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character.'
]);
        //This will return validation errors
        if($validator->fails()){
            return response()->json([
                'status'=>400,
                'errors'=>$validator->errors()
            ],400);
        }
        //Now save user into in database
        $user=new User();
        $user->name=$request->name;
        $user->email=$request->email;
        $user->password=Hash::make($request->password);
        $user->save();

        return response()->json([
            'status'=>200,
            'message'=>'User registered successfully.'
        ],200);
    }

       public function authenticate(Request $request){
         $validator = Validator::make($request->all(), [
           'email' => [
            'required',
             'email:rfc,dns',
            'max:255'
            ],

         'password' => [
             'required',
             'string',
             'min:8',
             'max:20',
             'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/'
            ]
        ]);
        //This will return validation errors
        if($validator->fails()){
            return response()->json([
                'status'=>400,
                'errors'=>$validator->errors()
            ],400);
        }
        if(Auth::attempt(['email'=>$request->email,'password'=>$request->password])){
            $user=User::find(Auth::user()->id);

            $token=$user->createToken('token')->plainTextToken;

            return response()->json([
                'status'=>200,
                'token'=>$token,
                'name'=>$user->name,
                'id'=>Auth::user()->id
            ],200);
        } else{
             return response()->json([
                'status'=>401,
                'message'=>'Either email/password is incorrect.'
            ],401);
        }
       }



       public function courses(Request $request){
        $courses=Course::where('user_id',$request->user()->id)
            ->with('level')
            ->get();
        return response()->json([
            'status'=>200,
            'courses'=>$courses
        ],200);
      }
} 