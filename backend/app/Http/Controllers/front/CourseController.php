<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\Course;
use App\Models\Category;
use App\Models\Level;
use App\Models\Language;
use Illuminate\Support\Facades\File;
use App\Models\Chapter;
use App\Models\Lesson;

use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Alignment;


class CourseController extends Controller
{
    //This method will return all courses for a specific user
    public function index(){

    }

    // This method will store/save a course in databse as a draft.
    public function store(Request $request){
        
        $validator=Validator::make($request->all(),[
            'title'=>'required|min:5'
        ]);

        if($validator->fails()){
            return response()->json([
                'status'=>400,
                'errors'=>$validator->errors()
            ],400);
        }

        //This will store course in db
        $course=new Course();
        $course->title=$request->title;
        $course->status=0;
        $course->user_id=$request->user()->id;
        $course->save();

        return response()->json([
            'status'=>200,
            'data'=>$course,
            'message'=>'Course has been created successfully.'
        ],200);

    }

    public function show($id){
        $course=Course::with('chapters','chapters.lessons')->find($id);

        if($course==null){
            return response()->json([
            'status'=>404,
            'message'=>'Course not found',
        ],404);
        }

        return response()->json([
            'status'=>200,
            'data'=>$course,
        ],200);
    }

    //this method will retunr categories/levels/languages
    public function metaData(){
        $categories=Category::all();
        $levels=Level::all();
        $languages=Language::all();

         return response()->json([
            'status'=>200,
            'categories'=>$categories,
            'levels'=>$levels,
            'languages'=>$languages,
        ],200);

    }


    //This method will update course basic data 
    public function update(Request $request,$id){

     $course=Course::find($id);

     if($course==null){
         return response()->json([
            'status'=>404,
            'message'=>'Course not found',
        ],404);
     }
        
        $validator=Validator::make($request->all(),[
            'title'=>'required|min:5',
            'category'=>'required',
            'level'=>'required',
            'language'=>'required',
            'sell_price'=>'required',
        ]);

        if($validator->fails()){
            return response()->json([
                'status'=>400,
                'errors'=>$validator->errors()
            ],400);
        }

        //This will update course in db
        $course->title=$request->title;
        $course->category_id=$request->category;
        $course->level_id=$request->level;
        $course->language_id=$request->language;
        $course->price=$request->sell_price;
        $course->cross_price=$request->cross_price;
        $course->description=$request->description;
        $course->save();

        return response()->json([
            'status'=>200,
            'data'=>$course,
            'message'=>'Course updated successfully.'
        ],200);

    }

    //This method will upload course basic data
    public function saveCourseImage($id, Request $request){
    
        $course = Course::find($id); 

        if ($course == null) {
            return response()->json([
                'status' => 404,
                'message' => 'Course not found.'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'image' => 'required|mimes:png,jpg,jpeg,webp'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        // Delete old image
        if ($course->image != "") {

            if (File::exists(public_path('uploads/course/' . $course->image))) {
                File::delete(public_path('uploads/course/' . $course->image));
            }

            if (File::exists(public_path('uploads/course/small/' . $course->image))) {
                File::delete(public_path('uploads/course/small/' . $course->image));
            }
        }

        // Upload image
        $image = $request->file('image');

        $ext = $image->getClientOriginalExtension();
        $imageName = time() . '-' . $id . '.' . $ext;

        $image->move(public_path('uploads/course'), $imageName);

        // Create thumbnail
        $manager = new ImageManager(new Driver());

        $img = $manager->read(public_path('uploads/course/' . $imageName));

        $img->cover(750, 450);

        $img->save(public_path('uploads/course/small/' . $imageName));

        $course->image = $imageName;
        $course->save();

        return response()->json([
            'status' => 200,
            'data' => $course,
            'message' => 'Image uploaded successfully.'
        ], 200);
    }


    //This method will publish/unpublish course
    public function changeStatus($id, Request $request){
        $course= Course::find($id);

        if ($course == null) {
            return response()->json([
                'status' => 404,
                'message' => 'Course not found.'
            ], 404);
        }

        //Atleast one chapter is required
        $chapters=Chapter::where('course_id',$id)->pluck('id')->toArray();

        if(count($chapters)==0){
            return response()->json([
            'status' => 200,
            'course'=>$course,
            'message' =>"A chapter is require before you can publish the course."
        ], 200);
        }

        //Atleast one lesson with video is required 
        $lessonCount=Lesson::whereIn('chapter_id',$chapters)
                    ->where('status',1)
                    ->whereNotNull('video')
                    ->count();

        if($lessonCount==0){
            return response()->json([
                'status' => 200,
                'course'=>$course,
                'message' =>"Atleast one lesson with video is required to publish this course."
            ], 200);
        }

        $course->status=$request->status;
        $course->save();

        $message=($course->status==1) ? 'Course published successfully.' : 'Course unpublished successfully.';

        return response()->json([
            'status' => 200,
            'course'=>$course,
            'message' => $message
        ], 200);

    }
    

    //This method will delete course
    public function destroy($id ,Request $request){
        $course=Course::where('id',$id)
                    ->where('user_id',$request->user()->id)
                    ->first();

        if($course==null){
            return response()->json([
                'status' => 404,
                'message' => 'Course not found.'
            ], 404);
        }
        
        $chapters=Chapter::where('course_id',$course->id)->get();

        if(!empty($chapters)){
            foreach($chapters as $chapter){
                $lessons=Lesson::where('chapter_id',$chapter->id)->get();
                if(!empty($lessons)){
                    foreach($lessons as $lesson){

                        if ($lesson->video != "") {

                            if (File::exists(public_path('uploads/course/videos/' . $lesson->video))) {
                                File::delete(public_path('uploads/course/videos/' . $lesson->video));
                            }
                        }
                          $lesson->delete();
                    }
                }
            }
        }

        if($course->image!=""){
            if (File::exists(public_path('uploads/course/small/' . $course->image))) {
                File::delete(public_path('uploads/course/small/' . $course->image));
            }
            

            if (File::exists(public_path('uploads/course/' . $course->image))) {
                File::delete(public_path('uploads/course/' . $course->image));
            }
        }


        $course->delete();

        return response()->json([
                'status' => 200,
                'message' => 'Course deleted successfully.'
            ], 200);
    }

    
}
