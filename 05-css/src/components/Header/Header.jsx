import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  return (
    <div className={styles.header}>
      <h3>SMEXY</h3>
      <button className={styles.btn}>CLick me to login</button>
    </div>
  )
}

export default Header
