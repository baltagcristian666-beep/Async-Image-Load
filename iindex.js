function getImagePromise(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const img = new Image()
            img.src = url
            img.alt = 'scenic image'
            img.addEventListener('load', () => resolve(img))
            img.addEventListener('error', () => reject(new Error(`Failed to load image: ${url}`)))
        }, 500)
    })
}

const images = [
    'https://scrimba.com/links/advancedjs-resources-images-scenic1',
    'https://scrimba.com/links/advancedjs-resources-images-scenic2',
    'https://scrimba.com/links/advancedjs-resources-images-scenic3'
]

async function preloadImages(imageUrlsArr) {
    const imgContainer = document.getElementById('img-container')
    const uploadContainer = document.getElementById('upload-container')
/*
Challenge:
  1. Create an array of promises using getImagePromise.
  2. Save the results of calling all of those promises 
     in one go to a const 'results'.
  3. If the promises resolve: 
     - log "All images loaded successfully!".
     - hide 'uploadContainer'
     - iterate over the results and render them to imgContainer.
  4. If the promises reject:
     - catch and log the error.
*/try{
    ///Single Promise
    // let results = []
    // for(const image of imageUrlsArr){
    //     results.push((await getImagePromise(image)))
    // }
    
    ///Multiple promisses
    const promises = imageUrlsArr.map(img=>{
        return getImagePromise(img)
    })
    console.log(promises)
    const results = await Promise.all(promises)
    console.log(results)
    
    // const results = await Promise.all([getImagePromise(imageUrlsArr[0]), getImagePromise(imageUrlsArr[1]), getImagePromise(imageUrlsArr[2])])
    console.log("All images loaded successfully!")
    uploadContainer.style.visibility = "hidden"
    imgContainer.append(...results)
    // results.forEach(e=>{
    //     imgContainer.append(e)
    // })
    //const getImagePromise(images[0])
     
   
    
}catch(err){
        console.log(err)
    }
    
    
  //  console.log(results)
}

document.getElementById('submit-imgs').addEventListener('click', () => preloadImages(images))
