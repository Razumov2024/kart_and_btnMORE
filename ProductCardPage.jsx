import logo from './logo.svg';
import '../../theme/scss/Product.css';
import {useEffect, useState} from 'react';
import { Card } from './Card'
import CardDetails from './CardDetails';

function ProductCardPage() {

  const [proizvolnoe, setProizvolnoe] = useState(true);

  // const test = 'asadasdadas'

  const [test, setTest] = useState(0);

  // useEffect(() => {
  //   console.log('Правки', test);
  // })
  const [selected, setSelected] = useState();
  const results = [
{
  path: 'img1.jpg',
  name: 'Новая сосновка',
  amenities: [
    { label: '6 спальных мест', icon: 'img1.jpg' },
    { label: 'Настольный теннис', icon: 'img1.jpg' },
    { label: 'Баня', icon: 'sauna.svg' },
    { label: 'Бассейн', icon: 'pool.svg' }
  ],
  price: 10000
},


{
  path: 'img2.jpg',
  name: 'Новая сосновка',
  amenities: [
    { label: '6 спальных мест', icon: 'bed.svg' },
    { label: 'Настольный теннис', icon: 'pingpong.svg' },
    { label: 'Баня', icon: 'sauna.svg' },
    { label: 'Бассейн', icon: 'pool.svg' }
  ],
  price: 10000
},


{
  path: 'img3.jpg',
  name: 'Новая сосновка',
  amenities: [
    { label: '6 спальных мест', icon: 'bed.svg' },
    { label: 'Настольный теннис', icon: 'pingpong.svg' },
    { label: 'Баня', icon: 'sauna.svg' },
    { label: 'Бассейн', icon: 'pool.svg' }
  ],
  price: 10000
},



{
  path: 'img33.jpg',
  name: 'Новая сосновка',
  amenities: [
    { label: '6 спальных мест', icon: 'bed.svg' },
    { label: 'Настольный теннис', icon: 'pingpong.svg' },
    { label: 'Баня', icon: 'sauna.svg' },
    { label: 'Бассейн', icon: 'pool.svg' }
  ],
  price: 10000
},

{
  path: 'img3.jpg',
  name: 'Новая сосновка',
  amenities: [
    { label: '6 спальных мест', icon: 'bed.svg' },
    { label: 'Настольный теннис', icon: 'pingpong.svg' },
    { label: 'Баня', icon: 'sauna.svg' },
    { label: 'Бассейн', icon: 'pool.svg' }
  ],
  price: 10000
},



{
  path: 'img33.jpg',
  name: 'Новая сосновка',
  amenities: [
    { label: '6 спальных мест', icon: 'bed.svg' },
    { label: 'Настольный теннис', icon: 'pingpong.svg' },
    { label: 'Баня', icon: 'sauna.svg' },
    { label: 'Бассейн', icon: 'pool.svg' }
  ],
  price: 10000
}


  ]

  return (
    
    // <div className="App">
    //   <header className="App-header">
    //     {proizvolnoe ? 'Кнопка включена': 'Кнопка выключена'}
    //     <div onClick={() => {setProizvolnoe(!proizvolnoe)}}>Кликни сюда</div>
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>

        
    //     {
    //       proizvolnoe ? (
    //                 <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //       ) : null
    //     }

    //   </header>

  
    // </div>
    
    <div>
      {/* <button onClick={() => setTest(32423)}> Кнопка </button> */}
<div className='card-container'>
  {
    results.map(item => 
      <Card 
        item={item} 
        setSelected={setSelected}
      />
    )
  }
</div>


  <div>
{selected ? <CardDetails item={selected} setSelected={setSelected} /> : null}

  </div>
    </div>
    
  );
}

export default ProductCardPage;
