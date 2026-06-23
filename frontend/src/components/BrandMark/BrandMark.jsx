import logoImage from '../../assets/images/flyoillogo.jpeg';

export default function BrandMark({ className = '' }) {
  return (
    <span className={`brand-mark ${className}`.trim()} aria-hidden="true">
      <img className="brand-mark__image" src={logoImage} alt="" />
    </span>
  );
}
