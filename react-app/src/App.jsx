import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const [name, setName] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);

  function type(e){
    setName(e.target.value)
    setPage(1);
    // console.log(e.target.value)    
  }
  function next (pages){
    setPage(prev => {
      if (prev + 1 > pages) return prev
      else return prev + 1
    })
  }

  function prev(){
    setPage(prev => {
      if(prev - 1 < 1) return prev;
      else return prev - 1
    })
  }

  function showPerson(e){
    const card = e.target.closest('.card')
    if(!card) return

    const id = Number(card.dataset.id);
    const person = data.results.find(item => item.id === id)
    setSelectedPerson(person)
  }

  const fetchData = async () =>{
      
    try {
      
      const response = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}&name=${name}`);
      const res = await response.json();

      if(res.error) {
        setError('Персонаж не найден');
        setData([]);
        return;
      }

      setError('');
      setData(res);
    
    } finally {
      setLoading(false);
    }
    
  }

  useEffect(()=>{
    setLoading(true);
    if(!name){
      setData([])
      setError('')
      setPage(1)
      setLoading(false)
      return;
    }
    
    const timer = setTimeout(() => {
      fetchData();
    }, 400);

    return () => clearTimeout(timer);
  },[name])

  useEffect(()=> {
    
    if(!name) return;
    fetchData();
    
  },[page])

  return (
    <>
      <div>Поиск персонажей Rick Morty</div>
      <input onChange={type} type="text" placeholder='Введите имя'/>      <br />
      <button onClick={prev}>Назад</button>
      <span>{data.info ? page : 0} страница из {data.info?.pages || 0}</span>
      <button onClick={()=>next(data.info.pages)}>Вперед</button>
      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}
      <div className='cards' onClick={showPerson}>
        {data.results?.map(person => {
          return <div className='card' key={person.id} data-id={person.id}>
                    <img className='img' src={person.image}/>
                    {person.name}
                 </div>
        })         
      }
      </div>
      {selectedPerson && (
        <>
          <p>Подробнее о персонаже</p>
          <pre>{JSON.stringify(selectedPerson,null,2)}</pre>
        </>
      )}
    </>
  )
}

export default App
