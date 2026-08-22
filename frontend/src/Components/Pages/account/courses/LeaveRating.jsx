import React, { useEffect, useState } from 'react'
import Layout from '../../../Common/Layout'
import { Link, useParams } from 'react-router-dom'
import UserSidebar from '../../../Common/UserSidebar'
import { Rating } from 'react-simple-star-rating'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { apiUrl, token } from '../../../Common/Config'

const LeaveRating = () => {

    const [rating, setRating] = useState(0)
    const [course, setCourse] = useState(null)
    const [loading, setLoading] = useState(false)

    const params = useParams()

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()

    // Catch Rating value
    const handleRating = (rate) => {
        setRating(rate)
    }

    // Submit Rating
    const onSubmit = async (data) => {

        if (rating === 0) {
            toast.error('Please select a rating.')
            return
        }

        if (!course) {
            toast.error('Course not found.')
            return
        }

        setLoading(true)

        const formData = {
            ...data,
            course_id: course.id,
            rating: rating
        }

        try {

            const res = await fetch(`${apiUrl}/leave-rating`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            })

            const result = await res.json()

            if (result.status === 200) {

                toast.success(result.message)

                reset()
                setRating(0)

            } else {

                toast.error(result.message || 'Something went wrong.')

            }

        } catch (error) {

            console.error(error)
            toast.error('Something went wrong. Please try again.')

        } finally {

            setLoading(false)

        }
    }

    // Fetch Course
    const fetchCourse = async () => {

        try {

            const res = await fetch(`${apiUrl}/courses/${params.id}`, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })

            const result = await res.json()

            if (result.status === 200) {

                setCourse(result.data)

            } else {

                toast.error(result.message || 'Unable to fetch course.')

            }

        } catch (error) {

            console.error(error)
            toast.error('Something went wrong while loading the course.')

        }
    }

    useEffect(() => {
        fetchCourse()
    }, [params.id])

    return (
        <div>

            <Layout>

                <section className='section-4'>

                    <div className='container pb-5 pt-3'>

                        {/* Breadcrumb */}
                        <nav aria-label="breadcrumb">

                            <ol className="breadcrumb">

                                <li className="breadcrumb-item">
                                    <Link to="/account">
                                        Account
                                    </Link>
                                </li>

                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >
                                    Leave Rating
                                </li>

                            </ol>

                        </nav>


                        <div className='row'>

                            {/* Page Title */}
                            <div className='col-md-12 mt-5 mb-3'>

                                <div className='d-flex justify-content-between'>

                                    <h2 className='h4 mb-0 pb-0'>
                                        Leave Rating / {course?.title || 'Course'}
                                    </h2>

                                </div>

                            </div>


                            {/* Sidebar */}
                            <div className='col-lg-3 account-sidebar'>

                                <UserSidebar />

                            </div>


                            {/* Rating Form */}
                            <div className='col-lg-9'>

                                <div className='row'>

                                    <div className="card p-3 border-0 shadow-lg">

                                        <div className="card-body">

                                            <form onSubmit={handleSubmit(onSubmit)}>

                                                {/* Comment */}
                                                <div className="mb-3">

                                                    <label className='form-label'>
                                                        Comment
                                                    </label>

                                                    <textarea
                                                        {...register('comment', {
                                                            required: 'Please enter your feedback.'
                                                        })}
                                                        className={`form-control ${
                                                            errors.comment
                                                                ? 'is-invalid'
                                                                : ''
                                                        }`}
                                                        placeholder='What is your personal feedback?'
                                                        rows="5"
                                                    />

                                                    {errors.comment && (
                                                        <p className='invalid-feedback'>
                                                            {errors.comment.message}
                                                        </p>
                                                    )}

                                                </div>


                                                {/* Rating */}
                                                <div className="mb-3">

                                                    <label className='form-label d-block'>
                                                        Rating
                                                    </label>

                                                    <Rating
                                                        onClick={handleRating}
                                                        initialValue={rating}
                                                        size={30}
                                                        transition
                                                        fillColor="#ffc107"
                                                        emptyColor="#cccccc"
                                                    />

                                                </div>


                                                {/* Submit */}
                                                <button
                                                    type="submit"
                                                    className='btn btn-primary'
                                                    disabled={loading}
                                                >

                                                    {loading
                                                        ? 'Submitting...'
                                                        : 'Submit'
                                                    }

                                                </button>

                                            </form>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </Layout>

        </div>
    )
}

export default LeaveRating