import axios from 'axios'
import { useEffect, useState } from 'react';

const App = () => {

  const [num, setNum] = useState(0);

  const fetchData = async () => {
    const raw = await axios.get('https://fakestoreapi.com/products/');
    console.log(raw.data);
  }

  useEffect(function(){
    fetchData();
  });

  return (
    <div className='h-screen bg-black text-white p-4'>
      <h1>{num}</h1>
      <button onClick={()=> setNum(num+1)} className='px-4 py-2 rounded-xl bg-emerald-500'>Get Data</button>
    </div>
  )
}

export default App
