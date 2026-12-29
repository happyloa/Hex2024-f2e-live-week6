<script setup lang="ts">
import { topics } from "~/data/articles";

usePageSeo("聯絡我們", "投稿文章、推薦主題，或告訴我們你想看什麼。");

const form = reactive({ name: "", email: "", topic: "", message: "" });
const sent = ref(false);
const result = useTemplateRef<HTMLElement>("result");
const { errors, validate } = useFormErrors(form, {
  name: [required("姓名")],
  email: [required("電子信箱"), emailRule],
  topic: [(value) => (value ? undefined : "請選擇主題")],
  message: [required("內容"), minLength(10, "內容")],
});

function submit() {
  if (!validate()) return;
  sent.value = true;
  nextTick(() => result.value?.focus());
}
function reset() {
  Object.assign(form, { topic: "", message: "" });
  sent.value = false;
}
</script>

<template>
  <section class="px-3 pt-[30px] pb-[60px] md:py-[100px]">
    <div class="mx-auto max-w-[1296px]">
      <AtomBreadcrumb
        :items="[{ title: '聯絡我們' }]"
        class="mb-[23px] md:mb-8"
      />
      <h1
        class="mb-10 text-h1-sm font-black text-neutral-500 md:mb-[60px] md:text-h1"
      >
        聯絡我們
      </h1>
      <div class="grid items-start gap-10 lg:grid-cols-[1fr_636px] lg:gap-12">
        <div class="lg:sticky lg:top-[172px]">
          <h2 class="mb-6 text-h2-sm font-black text-neutral-500 md:text-h2">
            想看什麼主題由你決定！
          </h2>
          <p class="mb-6 max-w-[480px] text-fs-1 text-neutral-400 md:mb-9">
            私房路線、最近愛上的餐廳、家裡剛整理好的角落，都可以寫給我們。還沒寫成文章也沒關係，先用幾句話告訴編輯部你想分享什麼。
          </p>
          <h3 class="mb-3 text-h6 leading-5 font-bold text-neutral-600">
            投稿前先準備
          </h3>
          <ul class="flex flex-col gap-2 pl-2 text-fs-1 text-neutral-400">
            <li class="flex">
              <span aria-hidden="true" class="w-4">·</span>一段兩三句話的摘要
            </li>
            <li class="flex">
              <span aria-hidden="true" class="w-4">·</span
              >自己拍攝、可以授權刊登的照片
            </li>
          </ul>
        </div>

        <div
          v-if="sent"
          ref="result"
          tabindex="-1"
          class="rounded-xl border border-accent-200 bg-white p-6 text-center outline-hidden md:p-10"
        >
          <h2 class="mb-4 text-h2-sm font-black text-accent-200 md:text-h2">
            謝謝你，{{ form.name }}
          </h2>
          <p class="mb-10 text-fs-1 text-neutral-400">
            表單檢查完成。這是切版練習的示範流程，內容沒有寄出，也沒有儲存。
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <AtomButton text="瀏覽文章" to="/articles" has-icon />
            <AtomButton intent="gray" text="再寫一則" @click="reset" />
          </div>
        </div>
        <form
          v-else
          novalidate
          class="flex flex-col gap-4 rounded-xl border border-primary-300 bg-white p-[23px] text-neutral-500 md:p-[39px]"
          @submit.prevent="submit"
        >
          <h2 class="mb-2 text-h4 font-black text-accent-200 md:mb-6">
            投稿與聯絡
          </h2>
          <FormField
            id="name"
            v-model="form.name"
            label="姓名"
            placeholder="請輸入姓名"
            autocomplete="name"
            :error="errors.name"
          />
          <FormField
            id="email"
            v-model="form.email"
            label="電子信箱"
            type="email"
            placeholder="請輸入電子信箱"
            autocomplete="email"
            :error="errors.email"
          />
          <fieldset
            id="topic"
            tabindex="-1"
            class="outline-hidden"
            :aria-describedby="errors.topic ? 'topic-error' : undefined"
          >
            <legend
              class="mb-2 text-h6 leading-5 font-bold transition duration-300 md:mb-3"
              :class="errors.topic && 'text-special-danger'"
            >
              主題
            </legend>
            <div class="flex flex-wrap gap-2">
              <label
                v-for="{ name } in topics"
                :key="name"
                class="cursor-pointer rounded-sm bg-neutral-100 px-3 py-2 text-fs-1 text-neutral-400 outline-offset-2 transition duration-300 hover:bg-accent-100 has-checked:bg-accent-200 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-accent-200"
              >
                <input
                  v-model="form.topic"
                  type="radio"
                  name="topic"
                  :value="name"
                  class="sr-only"
                />{{ name }}
              </label>
            </div>
            <p
              v-if="errors.topic"
              id="topic-error"
              class="mt-2 text-sm tracking-wider text-special-danger"
            >
              {{ errors.topic }}
            </p>
          </fieldset>
          <FormField
            id="message"
            v-model="form.message"
            label="內容"
            type="textarea"
            placeholder="想分享的故事，或想看到的主題"
            :error="errors.message"
          />
          <AtomButton
            type="submit"
            text="送出"
            has-icon
            size="sm"
            class="mt-2 w-full md:mt-6"
          />
        </form>
      </div>
    </div>
  </section>
</template>
