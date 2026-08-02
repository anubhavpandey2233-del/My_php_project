import React, { useState } from 'react'
import Layout from '../../Common/Layout'
import Accordion from 'react-bootstrap/Accordion';
import { MdSlowMotionVideo } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import ProgressBar from 'react-bootstrap/ProgressBar';
import { useParams } from 'react-router-dom';
import { apiUrl } from '../../Common/Config';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { token } from '../../Common/Config';
import ReactPlayer from 'react-player';
import toast from 'react-hot-toast'


const WatchCourse = () => {
  const [course, setCourse] = useState()
  const [activeLesson, setActiveLesson] = useState(null)
  const [completedLessons,setcompletedLessons]=useState([])
  const [progress,setProgress]=useState(0)
  const params = useParams()

  const fetchCourse = async () => {
    await fetch(`${apiUrl}/enroll/${params.id}`, {
      method: "GET",
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    })
      .then(res => res.json())
      .then(result => {
        if (result.status == 200) {

          setCourse(result.data)
          setActiveLesson(result.activeLesson)
          setcompletedLessons(result.completedLessons)
          setProgress(result.progress)

        } else {
          console.log("Something went wrong");

        }
      });
  }

  const showLesson = async (lesson) => {
    setActiveLesson(lesson)
    const data = {
      lesson_id: lesson.id,
      chapter_id: lesson.chapter_id,
      course_id: params.id,
    }

    await fetch(`${apiUrl}/save-activity`, {
      method: "POST",
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(result => {
        if (result.status == 200) {
          // showLesson()
        } else {
          console.log("Something went wrong");

        }
      });
  }


  const markAsComplete = async (activeLesson) => {
    const data = {
      lesson_id: activeLesson.id,
      chapter_id: activeLesson.chapter_id,
      course_id: params.id,
    }

    await fetch(`${apiUrl}/mark-as-complete`, {
      method: "POST",
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(result => {
        if (result.status == 200) {
          toast.success(result.message)
          setcompletedLessons(result.completedLessons)
          setProgress(result.progress)
        } else {
          console.log("Something went wrong");

        }
      });
  }

  useEffect(() => {
    fetchCourse()
  }, [])

  return (
    <Layout>
      {
        course &&

        <section className='section-5 my-5'>
          <div className='container'>
            <div className='row'>
              <div className='col-md-8'>
                {
                  activeLesson && activeLesson &&
                  <>
                    <div className='video'>
                      <ReactPlayer
                        src={activeLesson.video_url}
                        controls
                        width="100%"
                        height="400px"
                      />
                    </div>
                    <div className='meta-content'>
                      <div className='d-flex justify-content-between align-items-center border-bottom pb-2 mb-3 pt-1'>
                        <h3 className='pt-2'>{activeLesson.title}</h3>
                        <div>
                          <Link onClick={() => markAsComplete(activeLesson)} className={`${completedLessons.includes(activeLesson.id)? 'disabled':''} btn btn-primary px-3`}>
                            Mark as complete <IoMdCheckmarkCircleOutline size={20} /> </Link>
                        </div>
                      </div>
                      <div
                        dangerouslySetInnerHTML={{
                          __html: activeLesson?.description || ""
                        }}
                      ></div>
                    </div>
                  </>
                }
              </div>
              <div className='col-md-4'>
                <div className='card rounded-0'>
                  <div className='card-body'>
                    <div className='h6'>
                      <strong>{course.title}</strong>
                    </div>
                    <div className='py-2'>
                      <ProgressBar now={progress} />
                      <div className='pt-2'>
                        {progress}% complete
                      </div>
                    </div>
                    <Accordion flush>
                      {
                        course && course.chapters.map(chapter => {
                          return (
                            <Accordion.Item eventKey={chapter.id}>
                              <Accordion.Header>{chapter.title}</Accordion.Header>
                              <Accordion.Body className='pt-2 pb-0 ps-0'>
                                <ul className='lessons mb-0'>
                                  {
                                    chapter.lessons && chapter.lessons.map(lesson => {
                                      return (
                                        <li className='pb-2'>
                                          <Link  className={`${completedLessons && completedLessons.includes(lesson.id)? 'text-success':''}`}  onClick={() => showLesson(lesson)}>
                                            <MdSlowMotionVideo size={20} /> {lesson.title}
                                          </Link>
                                        </li>
                                      )
                                    })
                                  }


                                </ul>
                              </Accordion.Body>
                            </Accordion.Item>
                          )
                        })
                      }


                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      }
    </Layout>
  )
}

export default WatchCourse
