import React, { useEffect } from 'react'
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useParams } from 'react-router-dom';
import { apiUrl, token } from '../../../Common/Config';
import { MdDragIndicator } from "react-icons/md";
import { HiPencilSquare } from "react-icons/hi2";
import { FaTrashAlt } from "react-icons/fa";
import UpdateOutcome from './UpdateOutcome';




const ManageOutcome = () => {


    const [loading, setLoading] = useState(false);
    const [outcomes, setOutcomes] = useState([]);

    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const params = useParams();

    const [showOutcome, setShowOutcome] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    const onSubmit = async (data) => {
        setLoading(true)

        const fromData = { ...data, course_id: params.id }

        await fetch(`${apiUrl}/outcomes`, {
            method: "POST",
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(fromData)
        })
            .then(res => res.json())
            .then(result => {
                setLoading(false)
                if (result.status == 200) {
                    const newoutcomes = [...outcomes, result.data]
                    setOutcomes(newoutcomes)
                    toast.success(result.message)
                    reset();
                } else {
                    console.log("Something went wrong");

                }
            });
    }


    const fetchOutcomes = async () => {

        await fetch(`${apiUrl}/outcomes?course_id=${params.id}`, {
            method: "GET",
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(result => {
                console.log(result);

                if (result.status == 200) {
                    setOutcomes(result.data);
                } else {
                    console.log("Something went wrong");

                }
            });
    }

    useEffect(() => {
        fetchOutcomes()
    }, [])
    return (
        <>
            <div className="card shadow-lg border-0">
                <div className="card-body p-4">
                    <div className="d-flex">
                        <h4 className="h5 mb-3">Outcome</h4>
                    </div>

                    <form className='mb-4' onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <input
                                {
                                ...register("outcome", {
                                    required: "The outcome field is required."
                                })
                                }
                                type="text"
                                className={`form-control ${errors.outcome && 'is-invalid'}`}
                                placeholder='Outcome'
                            />
                            {
                                errors.outcome && <p className='invalid-feedback'>{errors.outcome.message}</p>
                            }
                        </div>
                        <button
                            disabled={loading}
                            className='btn btn-primary'>
                            {loading == false ? 'Save' : 'please wait...'}
                        </button>
                    </form>

                    {
                        outcomes && outcomes.map(outcome => {
                            return (
                                <div key={`outcome-${outcome.id}`} className="card shadow mb-2">
                                    <div className="card-body p-2 d-flex">
                                        <div><MdDragIndicator /></div>
                                        <div className="d-flex ps-2 justify-content-between w-100">
                                            <div>{outcome.text}</div>
                                            <div className="d-flex">
                                                <a href="#" onClick={()=>handleShow()} className="text-primary me-1">
                                                    <HiPencilSquare />
                                                </a>
                                                <div className="text-danger">
                                                    <FaTrashAlt />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
            </div>


            <UpdateOutcome 
            showOutcome={setOutcome}
            handleClose={handleClose}
            outcomes={outcomes}
            setOutcomes={setOutcomes}
            />
        </>


    )
}

export default ManageOutcome
