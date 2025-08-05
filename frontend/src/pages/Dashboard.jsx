import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
const Dashboard = () => {
    const [interns,setInterns]=useState([])
     useEffect(() => {
    axios.get('http://localhost:5000/api/interns')
      .then(res => setInterns(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
   <div className="p-6">
      <h1 className="text-2xl mb-4">Referral Dashboard</h1>
      {interns.length === 0 ? (
        <p>No data found</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Referral Code</th>
              <th className="border p-2">Donations</th>
            </tr>
          </thead>
          <tbody>
            {interns.map((item, idx) => (
              <tr key={idx}>
                <td className="border p-2">{item.name}</td>
                <td className="border p-2">{item.referralCode}</td>
                <td className="border p-2">{item.donations}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Dashboard