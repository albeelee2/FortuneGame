/* 資料串接 */
let engT = document.getElementsByClassName("action")[0];
console.log(engT)
let mainText = [engT.parentElement.getAttribute("title"),engT.parentElement.getAttribute("data-text")]; //前者為顯示的字，後者為資料庫裡的名稱["Fortune","fortune"]
let box = document.getElementsByClassName("box")[0]; //div class="box"
let h1 = document.createElement("h1"); // 創出<h1>
h1.textContent = mainText[0]; //h1的內容是mainText陣列中第一個
let hr = document.createElement("hr"); // 創出<hr>
let ol = document.createElement("ol"); // 創出<ol>
for (const key in datas[mainText[1]]) { //內容是datas裡的第二行(今日運勢)
    let li = document.createElement("li");
    li.classList.add("item");           //<li class="item">
    li.textContent = key;               //li的內容是key
    ol.appendChild(li);                 //把li放到ol層裡
}
let content = document.createElement("div");
content.classList.add("content","none"); /* 做的時候刪掉none才看的到add("content","none") */
let h3 = document.createElement("h3");
h3.setAttribute("id","title");
let p = document.createElement("p");
p.setAttribute("id","txt");
content.appendChild(h3);
content.appendChild(p);

let button = document.createElement("button"); //創出<button>
button.classList.add("btn");              //class="btn
button.setAttribute("type","button");     //button type="button"
button.textContent = "開始抽籤";
box.appendChild(h1);
box.appendChild(hr);
box.appendChild(ol);
box.appendChild(content);
box.appendChild(button);

// <div class="box">
//         <h1>Fortune</h1>
//         <hr>
//         <ol>
//             <li class="item">今日運勢</li>
//             <li class="item">本周運勢</li>
//             <li class="item">本年運勢</li>
//         </ol>
//     <div class="content none">
//         <h3>眼前機會浮現，請即刻行動</h3><br>
//         <p>你的直覺正在指引你走向正確的方向，別猶豫，勇敢前進。</p>
//     </div>
//         <button type="button" class="btn">開始抽籤</button>
// </div>    

/* 四個按鈕監聽 */
/* 標題監聽 */
let items = document.getElementsByClassName("item");
let result = document.getElementsByClassName("content")[0];
for (const item of items) {
    item.addEventListener("click",function(){
        /*內容決定*/
        let runRandom = Math.floor(Math.random() * datas[mainText[1]][this.textContent].length)
        let textAll = datas[mainText[1]][this.textContent][runRandom];
        let textArray = textAll.split("：")
        h3.innerHTML = textArray[0];
        p.innerHTML = textArray[1];
        // content.innerHTML = '<h3 style="text-align: center;">' + textArray[0] + '</h3><br>' + textArray[1]; 老師版的也可以直接加這樣，可做成同樣效果

        /*設定樣式*/
        for (const itembtn of items) {
            itembtn.classList.remove("action");
        }
        this.classList.add("action");
        let titleTxt = this.textContent;
        
        /* 免按開始抽籤直接開始搖 */
        // let load = document.getElementById("load");
        // load.classList.toggle("none");
        // result.classList.toggle("none");
        // document.getElementsByTagName("ol")[0].classList.toggle("none");
        // setTimeout(function(){
        //     load.remove()
        // },5000)
        // h1.textContent = titleTxt;
        

        /* 抽籤按鈕 */
        let btn = document.getElementsByClassName("btn")[0].addEventListener("click",function(){
                let load = document.getElementById("load");
                load.classList.toggle("none");
                result.classList.toggle("none");
                document.getElementsByTagName("ol")[0].classList.toggle("none");
                setTimeout(function(){
                        load.remove()
                    },2000)
                    h1.textContent = titleTxt;
                    this.innerHTML = "&#11148;再抽一次";
                    this.setAttribute("onclick","window.location.reload()");
                })
            })
        }
