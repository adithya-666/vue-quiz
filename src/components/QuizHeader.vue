<template>
       <header>
        <h4>Question 1/2</h4>
        <div class="bar">
            <div class="bar-progress"></div>
        </div>
    </header>
</template>

<style scoped>
header {
    margin-top: 20px;
}

header h4 {
    font-size: 30px;
}
.bar {
    width: 100%;
    height: 50px;
    background-color: #e0e0e0;
    border-radius: 50px;
    margin-top: 10px;
}

.bar-progress {
    width: 50%;
    height: 100%;
    background-color: #4caf50;
    border-radius: 50px;
}
</style>