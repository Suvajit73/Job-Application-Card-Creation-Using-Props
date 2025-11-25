import React from 'react'
import Card from './Components/Card'


const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      nameOfCompany: "Google",
      datePosted: "2 days ago",
      post: "Frontend Developer",
      tag1: "Full-time",
      tag2: "Junior level",
      pay: 48, // $ per hr
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      nameOfCompany: "Microsoft",
      datePosted: "5 days ago",
      post: "Backend Engineer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: 65,
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      nameOfCompany: "Amazon",
      datePosted: "10 days ago",
      post: "Software Development Engineer",
      tag1: "Full-time",
      tag2: "Junior level",
      pay: 55,
      location: "Kolkata, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      nameOfCompany: "Meta",
      datePosted: "1 day ago",
      post: "React Developer",
      tag1: "Part-time",
      tag2: "Mid level",
      pay: 60,
      location: "Remote"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      nameOfCompany: "Apple",
      datePosted: "7 days ago",
      post: "iOS Developer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: 72,
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      nameOfCompany: "Netflix",
      datePosted: "3 days ago",
      post: "Full Stack Engineer",
      tag1: "Full-time",
      tag2: "Mid level",
      pay: 68,
      location: "Remote"
    },
    {
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5436/5436949.png",
      nameOfCompany: "Adobe",
      datePosted: "9 days ago",
      post: "UI/UX Engineer",
      tag1: "Part-time",
      tag2: "Junior level",
      pay: 45,
      location: "Noida, India"
    },
    {
      brandLogo: "https://www.ibm.com/brand/experience-guides/developer/8f4e3cc2b5d52354a6d43c8edba1e3c9/02_8-bar-reverse.svg",
      nameOfCompany: "IBM",
      datePosted: "4 days ago",
      post: "Cloud Engineer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: 62,
      location: "Pune, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/oracle.com",
      nameOfCompany: "Oracle",
      datePosted: "6 days ago",
      post: "Database Administrator",
      tag1: "Full-time",
      tag2: "Mid level",
      pay: 58,
      location: "Chennai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      nameOfCompany: "Tesla",
      datePosted: "8 days ago",
      post: "Software Engineer",
      tag1: "Part-time",
      tag2: "Senior level",
      pay: 75,
      location: "Remote"
    }
  ];

  return (
    <div className='parent'>

      {jobOpenings.map(function (val, idx) {

        return <div key={idx}>
          <Card nameOfCompany={val.nameOfCompany}
            brandLogo={val.brandLogo}
            datePosted={val.datePosted}
            post={val.post}
            tag1={val.tag1}
            tag2={val.tag2}
            pay={val.pay}
            location={val.location}
          />
        </div>

      })}

    </div>
  )
}

export default App