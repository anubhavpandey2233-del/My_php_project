import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Pages/Home'
import Courses from './Components/Pages/Courses'
import Detail from './Components/Pages/Detail'
import Login from './Components/Pages/Login'
import Register from './Components/Pages/Register'
import MyLearning from './Components/Pages/account/MyLearning'
import MyCourses from './Components/Pages/account/MyCourses'
import WatchCourse from './Components/Pages/account/WatchCourse'
import ChangePassword from './Components/Pages/account/ChangePassword'
import { Toaster } from 'react-hot-toast' //alert message create successfully
import Dashboard from './Components/Pages/account/Dashboard'
import RequiredAuth from './Components/Common/RequiredAuth'
import CreateCourse from './Components/Pages/account/courses/CreateCourse'
import EditCourse from './Components/Pages/account/courses/EditCourse';
import EditLesson from './Components/Pages/account/courses/EditLesson'
import LeaveRating from './Components/Pages/account/courses/LeaveRating'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/detail/:id' element={<Detail />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/account/my-courses' element={<MyCourses />} />
          <Route path='/account/change-password' element={<ChangePassword />} />

          <Route path='/account/my-learning' element={
            <RequiredAuth>
              <MyLearning />
            </RequiredAuth>
          } />

          {/* <Route path='/account/my-learning' element={<MyLearning />} /> */}


          <Route path='/account/watch-course/:id'
            element={
              <RequiredAuth>
                <WatchCourse />
              </RequiredAuth>
            } />


            <Route path='/account/leave-rating/:id'
            element={
              <RequiredAuth>
                <LeaveRating />
              </RequiredAuth>
            } />

          <Route path='/account/dashboard' element={
            <RequiredAuth>
              <Dashboard />
            </RequiredAuth>
          } />

          <Route path='/account/courses/create' element={
            <RequiredAuth>
              <CreateCourse />
            </RequiredAuth>
          } />

          <Route path='/account/courses/edit/:id' element={
            <RequiredAuth>
              <EditCourse />
            </RequiredAuth>
          } />


          <Route path='/account/courses/edit-lesson/:id/:courseId' element={
            <RequiredAuth>
              <EditLesson />
            </RequiredAuth>
          } />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />

    </>
  )
}

export default App
