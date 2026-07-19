import React from 'react'
import Layout from '../Common/Layout'
import Hero from '../Common/Hero'
import FeatureCategories from '../Common/FeatureCategories'
import FeaturedCourses from '../Common/FeaturedCourses'


const Home = () => {
  return (
    <Layout>
      <Hero />
      <FeatureCategories />
      <FeaturedCourses />
    </Layout>
  )
}

export default Home
