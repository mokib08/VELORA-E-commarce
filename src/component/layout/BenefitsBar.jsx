
import '../../style/component/layout/BenefitsBar.scss'

const benefits = [
    ['ri-truck-line', 'Free Shipping', 'On orders over $100'],
    ['ri-secure-payment-line', 'Secure Payment', '100% protected checkout'],
    ['ri-customer-service-2-line', '24/7 Support', 'We are here to help'],
];

const BenefitsBar = () => {
    return <section className="benefits-bar">
        {benefits.map(([icon, title, text]) => <div className="benefit" key={title}>
            <i className={icon} />
            <div>
                <strong>{title}</strong>
                <span>{text}</span>
            </div>
        </div>)}
    </section>
}

export default BenefitsBar
