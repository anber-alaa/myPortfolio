import React from 'react'
import { Outlet } from 'react-router-dom'
import MenuBtn from '../MenuBtn/MenuBtn'

export default function Layout() {
    return (
        <>
        <Outlet/>
        <MenuBtn/>
        </>
    )
}
