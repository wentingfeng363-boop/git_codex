"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

type Category = "all" | "running" | "basketball" | "lifestyle" | "training";

type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "all">;
  tag: string;
  price: number;
  img: string;
  colors: string[];
};

type CartItem = {
  product: Product;
  size: string;
};

const categories: Array<{ id: Category; label: string }> = [
  { id: "all", label: "全部" },
  { id: "running", label: "跑步" },
  { id: "basketball", label: "篮球" },
  { id: "lifestyle", label: "生活" },
  { id: "training", label: "训练" }
];

const products: Product[] = [
  {
    id: "pegasus",
    name: "Nike Pegasus 41",
    category: "running",
    tag: "公路跑步鞋",
    price: 899,
    img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=85",
    colors: ["#111", "#f5f5f5", "#1f6feb"]
  },
  {
    id: "lebron",
    name: "Nike LeBron NXXT",
    category: "basketball",
    tag: "篮球鞋",
    price: 1299,
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85",
    colors: ["#111", "#d92727", "#c6ff00"]
  },
  {
    id: "airmax",
    name: "Nike Air Max 90",
    category: "lifestyle",
    tag: "经典休闲鞋",
    price: 999,
    img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=85",
    colors: ["#eee", "#111", "#d92727"]
  },
  {
    id: "metcon",
    name: "Nike Metcon 9",
    category: "training",
    tag: "综合训练鞋",
    price: 949,
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85",
    colors: ["#111", "#8f8f8f", "#f2d16b"]
  },
  {
    id: "vomero",
    name: "Nike Vomero",
    category: "running",
    tag: "缓震跑步鞋",
    price: 1099,
    img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=85",
    colors: ["#fff", "#1f6feb", "#111"]
  },
  {
    id: "dunk",
    name: "Nike Dunk Low",
    category: "lifestyle",
    tag: "街头休闲鞋",
    price: 799,
    img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    colors: ["#fff", "#111", "#85b6ff"]
  },
  {
    id: "gtcut",
    name: "Nike G.T. Cut",
    category: "basketball",
    tag: "速度型篮球鞋",
    price: 1199,
    img: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=900&q=85",
    colors: ["#111", "#f1f1f1", "#c6ff00"]
  },
  {
    id: "free",
    name: "Nike Free RN",
    category: "training",
    tag: "轻量训练鞋",
    price: 699,
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    colors: ["#f7f7f7", "#222", "#d92727"]
  }
];

const sizes = ["38.5", "39", "40", "40.5", "41", "42", "42.5", "43", "44"];

const yuan = (value: number) =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0
  }).format(value);

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(
    () => Object.fromEntries(products.map((product) => [product.id, sizes[0]]))
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const visibleProducts = useMemo(
    () =>
      activeCategory === "all"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory]
  );

  const total = cart.reduce((sum, item) => sum + item.product.price, 0);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const addToCart = (product: Product) => {
    setCart((current) => [
      ...current,
      {
        product,
        size: selectedSizes[product.id] ?? sizes[0]
      }
    ]);
    setIsDrawerOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className={isDrawerOpen ? styles.drawerOpen : undefined}>
      <div className={styles.topbar}>
        <span>会员满 ¥899 免运费</span>
        <span>门店自提最快 2 小时</span>
        <span>新品发售日历已更新</span>
      </div>

      <header className={styles.nav} aria-label="主导航">
        <div className={styles.brand}>NIKE</div>
        <nav className={styles.navLinks}>
          <a href="#new">新品</a>
          <a href="#shop">鞋类</a>
          <a href="#story">运动装备</a>
          <a href="#store">门店服务</a>
        </nav>
        <div className={styles.navActions}>
          <button className={styles.iconBtn} type="button" aria-label="搜索">
            <SearchIcon />
          </button>
          <button
            className={styles.iconBtn}
            type="button"
            aria-label="打开购物袋"
            onClick={() => setIsDrawerOpen(true)}
          >
            <BagIcon />
            <span className={styles.bagCount}>{cart.length}</span>
          </button>
        </div>
      </header>

      <main>
        <section className={styles.hero} id="new">
          <div className={styles.heroCopy}>
            <span className={styles.kicker}>NIKE 专卖店 · 夏季精选</span>
            <h1>Just Do It</h1>
            <p>
              从日常通勤到专业训练，精选鞋款、服饰与装备一次到位。清爽的试穿体验，利落的尺码选择，帮你更快找到下一双。
            </p>
            <div className={styles.heroActions}>
              <a className={styles.btn} href="#shop">
                立即选购
              </a>
              <a className={`${styles.btn} ${styles.secondary}`} href="#store">
                查看门店
              </a>
            </div>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=85"
              alt="红色运动鞋特写"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 50vw"
            />
            <div className={styles.floatingDeal}>
              <strong>本周主推：跑步焕新</strong>
              <span>精选跑鞋与训练服饰组合购买享会员积分加倍。</span>
            </div>
          </div>
        </section>

        <section className={styles.section} id="shop">
          <div className={styles.sectionHead}>
            <h2>热门鞋款</h2>
            <p>按运动场景快速筛选，选择尺码后加入购物袋。商品信息为页面展示用途。</p>
          </div>
          <div className={styles.filters} role="tablist" aria-label="商品筛选">
            {categories.map((category) => (
              <button
                className={`${styles.filter} ${
                  activeCategory === category.id ? styles.active : ""
                }`}
                type="button"
                aria-pressed={activeCategory === category.id}
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className={styles.productGrid}>
            {visibleProducts.map((product) => (
              <article className={styles.product} key={product.id}>
                <div className={styles.productMedia}>
                  <Image
                    src={product.img}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 25vw"
                  />
                </div>
                <div className={styles.productBody}>
                  <div className={styles.productMeta}>
                    <div className={styles.productTitleRow}>
                      <h3>{product.name}</h3>
                      <span className={styles.price}>{yuan(product.price)}</span>
                    </div>
                    <span className={styles.tag}>{product.tag}</span>
                  </div>
                  <div className={styles.swatches} aria-label="配色">
                    {product.colors.map((color) => (
                      <span
                        className={styles.swatch}
                        style={{ background: color }}
                        key={`${product.id}-${color}`}
                      />
                    ))}
                  </div>
                  <div className={styles.productControls}>
                    <select
                      className={styles.sizeSelect}
                      aria-label={`选择 ${product.name} 尺码`}
                      value={selectedSizes[product.id] ?? sizes[0]}
                      onChange={(event) =>
                        setSelectedSizes((current) => ({
                          ...current,
                          [product.id]: event.target.value
                        }))
                      }
                    >
                      {sizes.map((size) => (
                        <option value={size} key={size}>
                          EU {size}
                        </option>
                      ))}
                    </select>
                    <button
                      className={styles.add}
                      type="button"
                      aria-label={`加入购物袋：${product.name}`}
                      onClick={() => addToCart(product)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.storyBand} id="story">
          <div className={styles.storyCopy}>
            <h2>为每一次移动准备好</h2>
            <p>
              轻量跑步层、稳定训练鞋、日常百搭外套和球场装备，在同一个页面完成搭配。把注意力留给运动，把选择交给清晰的体验。
            </p>
          </div>
          <div className={styles.storyMedia}>
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
              alt="运动风服饰街拍"
              fill
              sizes="(max-width: 980px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className={styles.storePanel} id="store" aria-label="门店服务">
          <div>
            <strong>尺码顾问</strong>
            <span>到店试穿、脚型建议与运动场景推荐，帮你减少反复退换。</span>
          </div>
          <div>
            <strong>会员服务</strong>
            <span>积分、发售提醒、生日礼遇与专属活动名额。</span>
          </div>
          <div>
            <strong>门店自提</strong>
            <span>线上下单后可选择附近门店自提，适合临时补齐装备。</span>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>NIKE 专卖店概念单页</span>
        <span>© 2026 Demo Store. 非官方商业页面。</span>
      </footer>

      <button
        className={styles.drawerBackdrop}
        type="button"
        aria-label="关闭购物袋"
        aria-hidden={!isDrawerOpen}
        tabIndex={isDrawerOpen ? 0 : -1}
        onClick={() => setIsDrawerOpen(false)}
      />
      <aside className={styles.drawer} aria-label="购物袋" aria-modal="true">
        <div className={styles.drawerHead}>
          <h2>购物袋</h2>
          <button
            className={styles.iconBtn}
            type="button"
            aria-label="关闭购物袋"
            onClick={() => setIsDrawerOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>
        <div className={styles.drawerItems}>
          {cart.length === 0 ? (
            <div className={styles.empty}>购物袋还是空的。选择喜欢的鞋款和尺码后加入即可。</div>
          ) : (
            cart.map((item, index) => (
              <div className={styles.cartItem} key={`${item.product.id}-${item.size}-${index}`}>
                <div className={styles.cartThumb}>
                  <Image
                    src={item.product.img}
                    alt={item.product.name}
                    fill
                    sizes="74px"
                  />
                </div>
                <div className={styles.cartTitle}>
                  <strong>{item.product.name}</strong>
                  <span>
                    EU {item.size} · {yuan(item.product.price)}
                  </span>
                </div>
                <button
                  className={styles.remove}
                  type="button"
                  aria-label={`移除 ${item.product.name}`}
                  onClick={() => removeFromCart(index)}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
        <div className={styles.drawerFoot}>
          <div className={styles.total}>
            <span>合计</span>
            <span>{yuan(total)}</span>
          </div>
          <button className={`${styles.btn} ${styles.checkout}`} type="button">
            结算
          </button>
        </div>
      </aside>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4.2-4.2" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M6 8h12l-1 13H7L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
