import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const CreatePost = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.target)
    axios.post("https://post-app-ilp0.onrender.com/create-post", formData)
      .then((res) => {
        toast.success('🎉 Post Created Successfully!', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });

        setTimeout(() => {
          navigate("/feed")
        }, 2000);

      })
      .catch((err) => {
        console.log(err)
        alert("Error creating post")
      }).finally(() => {
        setLoading(false);
      })
  }
  return (

    <>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />

      <div className="box">
        <section className='create-post-section'>

          <h1>Create Post</h1>
          <form onSubmit={handleSubmit}>
            <input type="file" name='image' accept='image/*' />
            <input type="text" name='caption' placeholder='Enter your caption' />
            {loading && (
              <p>⏳ Creating post, please wait...</p>
            )}

            <button type="submit" disabled={loading}>
              Create Post
            </button>
          </form>

        </section>
      </div>



    </>
  )
}

export default CreatePost
