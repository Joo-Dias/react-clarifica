import { SearchInput } from '../../ui/SearchInput'
import styles from './styles.module.css'

export function Hero() {
    return (
        <section className={styles.container}>
            <div className={styles.section}>
                <div className={styles.topic}>
                    <div className={styles.title}>
                        <h1>Para onde vai o seu <strong>imposto?</strong></h1>
                    </div>
                    <div className={styles.subtitle}>
                        <p>Descubra como sua cidade gasta o dinheiro público.</p>
                        <p><strong>Dados oficiais, linguagem que você entende.</strong></p>
                    </div>
                </div>

                <div className={styles.search}>
                    <SearchInput />
                    <small>
                        Você pode buscar por <strong>cidade, bairro</strong> ou <strong>CEP</strong>
                    </small>
                </div>
            </div>
        </section>
    )
}