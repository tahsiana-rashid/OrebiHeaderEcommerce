import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='py-8'>
        <Container>
            <Flex>
                <div className="w-[40%]">
                    <Link to={"/"}>
                    <Image src={logo}/></Link>
                </div>
                <div className="w-[60%]">
                    <ul className="flex gap-x-5">
                        <li>
                            <Link to={"/"}>Home</Link>
                        </li>
                        <li>
                            <Link to={"/Shop"}>Shop</Link>
                        </li>
                        <li>
                            <Link to={"/About"}>About</Link>
                        </li>
                        <li>
                            <Link to={"/Contact"}>Contact</Link>
                        </li>
                    </ul>
                </div>
    
            </Flex>

        </Container>
        
        
        </div>
  )
}

export default Header