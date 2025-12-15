'use-client'

import styles from './styles.module.css'

import { Search } from 'lucide-react';

export function SearchInput() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.icon}>
                    <Search />
                </div>

                <input
                    type="text"
                    placeholder='Digite sua cidade ou bairro...'
                    className={styles.input}
                />
            </div>
        </section>
    )
}