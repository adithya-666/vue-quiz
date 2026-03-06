<template>
       <section id="question-container">
        <h1 class="question-title">
            What is the capital of France?
        </h1>
    </section>
    <section id="option-container">
        <div class="option">
            <p class="option-label">A.</p>
            <span class="option-value">Berlin</span>
        </div>
        <div class="option">
            <p class="option-label">B.</p>
            <span class="option-value">Paris</span>
        </div>
        <div class="option">
            <p class="option-label">C.</p>
            <div class="option-value">Madrid</div>
        </div>
    </section>
</template>

<style scoped>
#question-container {
    margin-top: 30px;
}

.question-title {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
}

.option {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.option-label {
    font-size: 20px;
    font-weight: bold;
    width: 50px;
    height: 50px;
    background-color: #e0e0e0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.option-value {
    font-size: 20px;
    font-weight: bold;
    padding: 0 20px;
    background-color: antiquewhite;
    width: 100%;
    height: 50px;
       display: flex;
    align-items: center;
}
</style>