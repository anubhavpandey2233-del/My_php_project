import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../../Common/Layout'
import UserSidebar from '../../Common/UserSidebar'
import EditCourse from "../../Common/EditCourse"
import { token } from '../../Common/Config';
import { apiUrl } from '../../Common/Config';


const MyCourses = () => {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchCourses = async () => {
        await fetch(`${apiUrl}/my-courses`, {
            method: "GET",
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        })
            .then(res => res.json())
            .then(result => {
                setLoading(false)
                if (result.status == 200) {
                    setCourses(result.courses)
                     console.log(result);

                } else {
                    console.log("Something went wrong");

                }
            });
    }

    const deleteCourse =async(id) => {
        if (confirm("Are uou sure you want to delete?")) {
            await fetch(`${apiUrl}/courses/${id}`, {
                method: "DELETE",
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
            })
                .then(res => res.json())
                .then(result => {
                    if (result.status == 200) {
                        const newCourses=courses.filter(courses=>course.id!=id)
                        setCourses(newCourses)
                    } else {
                        console.log("Something went wrong");

                    }
                });
        }
    }

    useEffect(() => {
        console.log("useEffect running");
        fetchCourses()
    }, [])

    return (
        <Layout>
            <section className='section-4'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12 mt-5 mb-3'>
                            <div className='d-flex justify-content-between'>
                                <h2 className='h4 mb-0 pb-0'>My Courses</h2>
                                <Link to="/account/courses/create" className='btn btn-primary'>Create</Link>
                            </div>
                        </div>
                        <div className='col-lg-3 account-sidebar'>
                            <UserSidebar />
                        </div>
                        <div className='col-lg-9'>
                            <div className='row gy-4'>
                                {
                                    courses && courses.map(course => {
                                        return (
                                            <EditCourse
                                                course={course}
                                                deleteCourse={deleteCourse}
                                            />
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default MyCourses
