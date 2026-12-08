let bucketArray = [];
let wishInput = document.getElementById('wish');
let dateTimeInput = document.getElementById('dt');
let mainDiv = document.getElementById('list');
// Added by Prabhu
function checkEmpty(){
    if(bucketArray.length == 0){
        const para = document.createElement('p');
        para.textContent = "there are no wishes";
        mainDiv.appendChild(para)
    }
    checkEmpty()
}
function addwish()
{
    let obj = {
        name: wishInput.value,
        date: dateTimeInput.value,
        isCompleted : false
    }
    bucketArray.push(obj);
    console.log(bucketArray)
    showArray(bucketArray)
}
function showArray (arr)
{
    arr.forEach((ele,ind) =>
    {
        const divv = document.createElement('div')
        divv.classList.add('wish')
        const para1 = document.createElement('p');
        para1.textContent = ele.name;
        const para2 = document.createElement('p')
        para2.textContent = ele.date
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox';
        const dlte = document.createElement('button')
        dlte.textContent = "delete"
        dlte.textContent = () =>deleteMyWish(ind)
        divv.append(para1, para2 ,checkbox, dlte)
        mainDiv.appendChild(divv)
    })
     wishInput.value = '';
    dateTimeInput.value = '';

}
function deleteMyWish(ind)
{
    bucketArray.splice(ind, 1);
    showArray(bucketArray)
}