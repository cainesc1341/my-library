// 検索キーワードを保持する変数
let searchKeyword = '';

// ページ読み込み時はすべての動画を表示しておく
window.onload = function() {
    updateDisplay();
};

// プルダウンを切り替えたときに、入力欄を一度空にして全表示に戻す
function clearAndSearch() {
    let searchBar = document.getElementById('search-bar');
    searchBar.value = '';
    searchKeyword = '';
    updateDisplay();
}

// 文字が入力されたときに実行される関数
function executeSearch() {
    let searchBar = document.getElementById('search-bar');
    searchKeyword = searchBar.value.toLowerCase().trim(); // 前後の余計な空白を消す
    
    updateDisplay();
}

// 検索モードに応じて表示・非表示を切り替える処理
function updateDisplay() {
    let cards = document.querySelectorAll('.media-card');
    let searchMode = document.getElementById('search-mode').value; // 'title' または 'tag'

    for (let i = 0; i < cards.length; i++) {
        let card = cards[i];
        let isMatch = false;

        // 検索窓が空っぽの場合は、無条件で全部表示する
        if (searchKeyword === '') {
            card.classList.remove('hide');
            continue;
        }

        if (searchMode === 'title') {
            // 【タイトル検索】
            let titleElement = card.querySelector('.video-title');
            let titleText = titleElement.textContent.toLowerCase();
            isMatch = titleText.includes(searchKeyword);
            
        } else if (searchMode === 'tag') {
            // 【複数タグ検索】
            // data-genreの中身（例: "お気に入り ゲーム"）を取得
            let cardGenresText = card.getAttribute('data-genre').toLowerCase();
            
            // スペースで区切って、タグの配列（リスト）に分解する
            let cardGenresList = cardGenresText.split(/\s+/); 

            // 入力されたキーワードが、登録されたタグのどれかに部分一致するかチェック
            for (let j = 0; j < cardGenresList.length; j++) {
                if (cardGenresList[j].includes(searchKeyword)) {
                    isMatch = true;
                    break; // 1つでも一致したらループを抜ける
                }
            }
        }

        // 判定結果に合わせて表示・非表示を切り替え
        if (isMatch) {
            card.classList.remove('hide');
        } else {
            card.classList.add('hide');
        }
    }
}