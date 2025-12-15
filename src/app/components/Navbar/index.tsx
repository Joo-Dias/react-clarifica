import styles from './styles.module.css'

import Image from 'next/image'

export function Navbar() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Image
                        src='/images/logo/Logo Azul.svg'
                        alt='Logo do Website'
                        width={180}
                        height={55}
                    />
                </div>
            </div>
        </header>
    )
}