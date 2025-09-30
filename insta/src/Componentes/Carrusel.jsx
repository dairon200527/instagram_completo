import React, { useState, useEffect } from 'react'
import { useTransition, animated, useSpringRef } from '@react-spring/web'


import '../Style/module.css'
/*const Australia = <img className='Img' src='https://i.imgur.com/gMjsQq6_d.jpeg?maxwidth=520&shape=thumb&fidelity=high' alt='Australia' />;
const Juegos = <img className='Img' src='https://i.imgur.com/L4ncL5c_d.jpeg?maxwidth=520&shape=thumb&fidelity=high' alt='Juegos'/>
const Exploracion = <img className='Img' src='https://i.imgur.com/miqpfSx_d.jpeg?maxwidth=520&shape=thumb&fidelity=high'  alt='Exploracion'/>

const pages = [
  ({ style }) => <animated.div style={{ ...style, background: 'black' }}>{Australia}</animated.div>,
  ({ style }) => <animated.div style={{ ...style, background: 'black' }}>{Juegos}</animated.div>,
  ({ style }) => <animated.div style={{ ...style, background: 'black' }}>{Exploracion}</animated.div>,
]*/
export default function Carrusel() {
  const [index, setIndex] = useState(0)
  const [imagenes,SetImagenes]=useState([])
  const [pages,setPages]=useState([])


  const transRef = useSpringRef()
  const transitions = useTransition(index, {
    ref: transRef,
    keys: null,
    from: { opacity: 0, transform: 'translate3d(20%,0,0)' },
    enter: { opacity: 1, transform: 'translate3d(0%,0,0)' },
    leave: { opacity: 0, transform: 'translate3d(-20%,0,0)' },
    config:{tension:170,friction:26}
  })

  useEffect(()=>{
    const IP=async()=>{
      try{
        const  res =await fetch('http://localhost:5000/obtener')
        const datos =await res.json()
        SetImagenes(datos)

        const CI= datos.map(recorrido=>(style)=>(
          <animated.div style={{ ...style, background: 'black' }}> 
          <img src={recorrido.edpoint} alt={recorrido.Nombre} className='Img' />
          </animated.div>

        ))
        setPages(CI)


      }
      catch(err){
        console.error(err)
      }
    }
    IP()
  },[])

  useEffect(() => {
    transRef.start()
  }, [index,transRef])

  useEffect(()=>{
    const intervalo=setInterval(()=>{
      setIndex(prev=>(prev+1)%pages.length)
    },3000)
    return()=>clearInterval(intervalo)
  },[])
  return (
    <div className='imagenes'>
      {transitions((style, i) => {
        const Page = pages[i]
        if(!Page) return null
        return <Page key={i}  style={style} />
      })}
    </div>
  )
}
