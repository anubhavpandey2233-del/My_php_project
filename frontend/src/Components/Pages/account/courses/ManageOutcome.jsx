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
import { Link } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";





const ManageOutcome = () => {


    const [loading, setLoading] = useState(false);
    const [outcomes, setOutcomes] = useState([]);
    const [outcomeData, setoutcomeData] = useState([]);

    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const params = useParams();

    const [showOutcome, setShowOutcome] = useState(false);
    const handleClose = () => setShowOutcome(false);
    const handleShow = (outcome) => {
        setShowOutcome(true);
        setoutcomeData(outcome)
    }

    const handleDragEnd = (result) => {
        if (!result.destination) return;

        const reorderedItems = Array.from(outcomes);
        const [movedItem] = reorderedItems.splice(result.source.index, 1);
        reorderedItems.splice(result.destination.index, 0, movedItem);

        setOutcomes(reorderedItems);
        saveOrder(reorderedItems);
    };

    const saveOrder = async(updatedOutcomes) => {
        await fetch(`${apiUrl}/sort-outcomes`, {
            method: "POST",
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({outcomes:updatedOutcomes})
        })
            .then(res => res.json())
            .then(result => {
                if (result.status == 200) {
                    toast.success(result.message)
                } else {
                    console.log("Something went wrong");

                }
            });

    }

    const onSubmit = async (data) => {
        setLoading(true)

        const formData = { ...data, course_id: params.id }

        await fetch(`${apiUrl}/outcomes`, {
            method: "POST",
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(formData)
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


    const deleteOutcome = async (id) => {
        if (confirm('Are you sure you want to delete..?')) {
            await fetch(`${apiUrl}/outcomes/${id}`, {
                method: "DELETE",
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
                        const newoutcomes = outcomes.filter(outcome => outcome.id != id)
                        setOutcomes(newoutcomes)
                        toast.success(result.message)
                        reset();
                    } else {
                        console.log("Something went wrong");

                    }
                });
        }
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

                    <DragDropContext onDragEnd={handleDragEnd} >
                        <Droppable droppableId="list">
                            {(provided) => (
                                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                                    {
                                        outcomes.map((outcome, index) => (
                                            <Draggable key={outcome.id} draggableId={`${outcome.id}`} index={index}>

                                                {(provided) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className="mt-2 border   bg-white shadow-lg  rounded"
                                                    >

                                                        <div className="card-body p-2 d-flex">
                                                            <div><MdDragIndicator /></div>
                                                            <div className="d-flex ps-2 justify-content-between w-100">
                                                                <div>{outcome.text}</div>
                                                                <div className="d-flex">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-link text-primary me-2 p-0"
                                                                        onClick={() => handleShow(outcome)}
                                                                    >
                                                                        <HiPencilSquare />
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-link text-danger p-0"
                                                                        onClick={() => deleteOutcome(outcome.id)}
                                                                    >
                                                                        <FaTrashAlt />
                                                                    </button>

                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>

                    {/* {
                        outcomes && outcomes.map(outcome => {
                            return (
                                <div key={`outcome-${outcome.id}`} className="card shadow mb-2">
                                    <div className="card-body p-2 d-flex">
                                        <div><MdDragIndicator /></div>
                                        <div className="d-flex ps-2 justify-content-between w-100">
                                            <div>{outcome.text}</div>
                                            <div className="d-flex">
                                                <button
                                                    type="button"
                                                    className="btn btn-link text-primary me-2 p-0"
                                                    onClick={() => handleShow(outcome)}
                                                >
                                                    <HiPencilSquare />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-link text-danger p-0"
                                                    onClick={() => deleteOutcome(outcome.id)}
                                                >
                                                    <FaTrashAlt />
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    } */}

                </div>
            </div>


            <UpdateOutcome
                outcomeData={outcomeData}
                showOutcome={showOutcome}
                handleClose={handleClose}
                outcomes={outcomes}
                setOutcomes={setOutcomes}
            />
        </>


    )
}

export default ManageOutcome
