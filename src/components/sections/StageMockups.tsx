import Image from "next/image";
import { stageMockupContent } from "../../../data/homeSections";
import styles from "./StageMockups.module.css";

type Props = {
  variant: "launch" | "growth" | "scale";
  image?: string;
};

function LaunchMockup() {
  const content = stageMockupContent.launch;
  const productColors = ["#c9bba5", "#8f9a8a", "#bd856a"];

  return (
    <svg viewBox="0 0 800 500" className={styles.mockupSvg} aria-hidden="true">
      <rect width="800" height="500" fill="#111111" />
      <rect width="800" height="48" fill="#171717" />
      <text x="42" y="30" fill="#ffffff" fontSize="17" fontWeight="700">{content.brand}</text>
      {content.navigation.map((label, index) => (
        <text key={label} x={490 + index * 62} y="29" fill="#a8a8a8" fontSize="11">{label}</text>
      ))}
      <circle cx="738" cy="24" r="11" fill="none" stroke="#777" />
      <path d="M733 22h10l-1 8h-8zM736 19a2 2 0 0 1 4 0" fill="none" stroke="#aaa" strokeWidth="1.4" />
      <rect x="0" y="48" width="800" height="224" fill="#202722" />
      <circle cx="620" cy="124" r="160" fill="#d66b45" opacity=".78" />
      <path d="M448 257c44-86 89-150 137-196" stroke="#f4d9b2" strokeWidth="3" opacity=".4" />
      <path d="M539 107h134l21 150H520z" fill="#eee8da" />
      <path d="M558 107c0-43 17-70 49-70s49 27 49 70" fill="none" stroke="#3b4239" strokeWidth="8" />
      <text x="44" y="112" fill="#e6e8df" fontSize="10" letterSpacing="3">{content.category}</text>
      <text x="42" y="158" fill="#ffffff" fontSize="39" fontWeight="500">{content.headline[0]}</text>
      <text x="42" y="203" fill="#ffffff" fontSize="39" fontWeight="500">{content.headline[1]}</text>
      <rect x="44" y="223" width="124" height="32" rx="16" fill="#f3eee4" />
      <text x="68" y="244" fill="#171717" fontSize="10" fontWeight="600">{content.button}</text>
      <text x="42" y="302" fill="#eeeeee" fontSize="13" fontWeight="600">{content.sectionTitle}</text>
      <text x="42" y="322" fill="#858585" fontSize="10">{content.sectionDescription}</text>
      {content.products.map((product, item) => {
        const x = 42 + item * 246;
        return (
          <g key={item}>
            <rect x={x} y="342" width="224" height="116" rx="8" fill={productColors[item]} />
            <circle cx={x + 112} cy="397" r="37" fill="#efece5" opacity=".9" />
            <path d={`M${x + 90} 435c0-29 8-48 22-48s22 19 22 48`} fill="#4a4b43" />
            <text x={x} y="477" fill="#d5d5d5" fontSize="10">{product.name}</text>
            <text x={x + 188} y="477" fill="#d5d5d5" fontSize="10">{product.price}</text>
          </g>
        );
      })}
    </svg>
  );
}

function GrowthMockup() {
  const content = stageMockupContent.growth;

  return (
    <svg viewBox="0 0 800 500" className={styles.mockupSvg} aria-hidden="true">
      <rect width="800" height="500" fill="#faf9f6" />
      <rect width="800" height="48" fill="#ffffff" />
      <text x="34" y="30" fill="#292824" fontSize="16" fontWeight="700">{content.brand}</text>
      {content.navigation.map((label, index) => (
        <text key={label} x={530 + index * 68} y="29" fill="#73716b" fontSize="10">{label}</text>
      ))}
      <circle cx="751" cy="24" r="10" fill="none" stroke="#777" />
      <rect x="35" y="72" width="385" height="375" rx="10" fill="#e4ded4" />
      <circle cx="268" cy="203" r="138" fill="#c5a98f" />
      <path d="M170 181c13-63 44-100 96-100 51 0 82 37 95 100l-14 139H184z" fill="#efe9dd" />
      <path d="M235 88c0-29 12-46 31-46s31 17 31 46" fill="none" stroke="#66584a" strokeWidth="8" />
      <path d="M181 239h183" stroke="#b4a494" strokeWidth="2" />
      <text x="454" y="104" fill="#6d6a63" fontSize="10" letterSpacing="2">{content.category}</text>
      <text x="454" y="143" fill="#25241f" fontSize="31" fontWeight="500">{content.headline[0]}</text>
      <text x="454" y="178" fill="#25241f" fontSize="31" fontWeight="500">{content.headline[1]}</text>
      <text x="454" y="218" fill="#55534d" fontSize="17">{content.price}</text>
      <text x="454" y="260" fill="#706e67" fontSize="11">{content.color}</text>
      {["#dfd5c6", "#454d40", "#9c6553"].map((color, index) => (
        <circle key={color} cx={466 + index * 39} cy="286" r="12" fill={color} stroke={index === 0 ? "#25241f" : "#ddd"} strokeWidth="2" />
      ))}
      <text x="454" y="329" fill="#706e67" fontSize="11">{content.variantLabel}</text>
      {content.variants.map((label, index) => (
        <g key={label}>
          <rect x={454 + index * 115} y="342" width="104" height="34" rx="17" fill={index === 0 ? "#25241f" : "none"} stroke="#ccc" />
          <text x={467 + index * 115} y="363" fill={index === 0 ? "#fff" : "#555"} fontSize="9">{label}</text>
        </g>
      ))}
      <rect x="454" y="397" width="294" height="42" rx="21" fill="#272721" />
      <text x="553" y="423" fill="#ffffff" fontSize="11" fontWeight="600">{content.button}</text>
      <text x="454" y="464" fill="#77756e" fontSize="10">{content.shippingNote}</text>
    </svg>
  );
}

function ScaleMockup() {
  const content = stageMockupContent.scale;

  return (
    <svg viewBox="0 0 800 500" className={styles.mockupSvg} aria-hidden="true">
      <rect width="800" height="500" fill="#101013" />
      <rect width="162" height="500" fill="#151519" />
      <circle cx="31" cy="29" r="9" fill="#9b79ff" />
      <text x="48" y="34" fill="#eeeeef" fontSize="13" fontWeight="600">{content.brand}</text>
      <text x="26" y="91" fill="#8f8d99" fontSize="10">{content.navigationTitle}</text>
      {content.navigation.map((label, index) => (
        <g key={label}>
          {index === 0 && <rect x="14" y="108" width="134" height="32" rx="8" fill="#292531" />}
          <circle cx="30" cy={124 + index * 43} r="4" fill={index === 0 ? "#b59aff" : "#65636e"} />
          <text x="43" y={128 + index * 43} fill={index === 0 ? "#fff" : "#aaa8b2"} fontSize="10">{label}</text>
        </g>
      ))}
      <text x="191" y="44" fill="#f4f3f6" fontSize="20" fontWeight="500">{content.title}</text>
      <text x="191" y="64" fill="#777580" fontSize="10">{content.description}</text>
      <rect x="655" y="25" width="112" height="29" rx="14" fill="#211f27" stroke="#37333f" />
      <text x="676" y="44" fill="#c5c2cc" fontSize="9">{content.dateRange}</text>
      {content.metrics.map((item, index) => (
        <g key={item.label}>
          <rect x={191 + index * 187} y="88" width="170" height="84" rx="10" fill="#19191e" stroke="#2a292f" />
          <text x={207 + index * 187} y="112" fill="#93919d" fontSize="10">{item.label}</text>
          <text x={207 + index * 187} y="143" fill="#f1eff5" fontSize="22" fontWeight="500">{item.value}</text>
          <text x={207 + index * 187} y="160" fill="#a886ff" fontSize="9">{item.change}</text>
        </g>
      ))}
      <rect x="191" y="190" width="360" height="184" rx="10" fill="#19191e" stroke="#2a292f" />
      <text x="208" y="216" fill="#e9e7ee" fontSize="12" fontWeight="500">{content.chartTitle}</text>
      <text x="208" y="234" fill="#85838f" fontSize="9">{content.chartDescription}</text>
      {[0, 1, 2].map((line) => (
        <line key={line} x1="208" y1={268 + line * 35} x2="532" y2={268 + line * 35} stroke="#302e36" />
      ))}
      {[28, 43, 37, 55, 48, 63, 54, 73, 66, 88, 74, 95, 82, 100, 91, 120].map((height, index) => (
        <rect
          key={`${height}-${index}`}
          x={216 + index * 18}
          y={350 - height}
          width="10"
          height={height}
          rx="3"
          fill={index > 11 ? "#a985ff" : "#7253c7"}
          opacity={index > 11 ? 1 : 0.68}
        />
      ))}
      <rect x="568" y="190" width="199" height="184" rx="10" fill="#19191e" stroke="#2a292f" />
      <text x="585" y="216" fill="#e9e7ee" fontSize="12" fontWeight="500">{content.ordersTitle}</text>
      {content.orders.map((order, index) => (
        <g key={order.id}>
          <line x1="584" y1={242 + index * 32} x2="750" y2={242 + index * 32} stroke="#2b2930" />
          <text x="586" y={260 + index * 32} fill="#ccc9d4" fontSize="9">{order.id}</text>
          <text x="681" y={260 + index * 32} fill="#9b79ff" fontSize="9">{order.status}</text>
          <text x="718" y={260 + index * 32} fill="#f0eef4" fontSize="9">{order.amount}</text>
        </g>
      ))}
      <text x="191" y="416" fill="#e9e7ee" fontSize="12" fontWeight="500">{content.productsTitle}</text>
      {content.products.map((product, index) => (
        <g key={product.name}>
          <rect x="191" y={430 + index * 20} width="576" height="16" rx="4" fill="#19191e" />
          <text x="201" y={442 + index * 20} fill="#c7c5cd" fontSize="8">{product.name}</text>
          <text x="715" y={442 + index * 20} fill="#aaa7b3" fontSize="8">{product.sold}</text>
        </g>
      ))}
    </svg>
  );
}

export default function StageMockups({ variant, image }: Props) {
  if (image) {
    return (
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 1023px) 100vw, 46vw"
        style={{ objectFit: "cover", objectPosition: "top" }}
      />
    );
  }

  if (variant === "launch") return <LaunchMockup />;
  if (variant === "growth") return <GrowthMockup />;
  return <ScaleMockup />;
}
