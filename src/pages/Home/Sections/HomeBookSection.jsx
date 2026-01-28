// src/pages/Home/Sections/HomeBookSection.jsx
import React from "react";
import styles from "../Home.module.css";

export default function HomeBookSection({
  sectionRefs,
  isVisible,
  booksData,
  isCarouselPaused,
  setIsCarouselPaused,
}) {
  return (
    <section
      id="books"
      ref={(el) => (sectionRefs.current.books = el)}
      className={[
        styles.homesection,
        styles.sectionBooks,
        // styles.sectionContainer,
        isVisible.books ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <div className={styles.booksPattern} />

      <div className={styles.bookscontainer}>
        <div className={`${styles.booksHeader} ${styles.luxFadeUp}`}>
          <div>
            <div className={styles.decorationBoxes}>
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`}
              />
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxYellow} ${styles.animationDecoBox}`}
              />
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxGray} ${styles.animationDecoBox}`}
              />
            </div>

            <h2 className={styles.titleBooks}>Buku</h2>
            <div className={styles.titleUnderline} />
          </div>
        </div>

        <div
          className={styles.booksCarouselContainer}
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
        >
          <div className={[styles.booksCarousel, isCarouselPaused ? styles.carouselPaused : ""].join(" ")}>
            {[...booksData, ...booksData].map((book, idx) => (
              <div key={`${book.id}-${idx}`} className={styles.bookCard}>
                <img src="/images/buku-nadi.jpeg" alt={book.title} className={styles.bookImage} />
                <div className={styles.bookPopup}>
                  <div className={styles.popupPrice}>{book.price}</div>
                  <p className={styles.popupDescription}>{book.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.buyButtonContainer}>
          <button className={`${styles.button} ${styles.buttonBuy}`}>Beli Sekarang</button>
        </div>
      </div>
    </section>
  );
}
