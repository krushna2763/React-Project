import React from 'react'
import {useDispatch} from 'react-redux'
import { useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {

    const tabs = ['Photos', 'Videos', 'GIF']   
    const dispatch = useDispatch()
    const activeTab = useSelector(state => state.search.activeTab)

  return (
    <div className='flex gap-5 p-10'>
      {tabs.map(function(elem,idx){
        return <button
        onClick={()=>{
            dispatch(setActiveTab(elem))
        }} className={` p-4 text-xl cursor-pointer active:scale-95 rounded uppercase ${activeTab === elem ? 'bg-blue-700' : 'bg-gray-700'}`} key={idx}>{elem}</button>
      })}
    </div>
  )
}

export default Tabs
