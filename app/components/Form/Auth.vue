<script setup lang="ts">
/** 登入與註冊共用的表單 */
const { mode } = defineProps<{ mode: "login" | "register" }>();
const { login } = useDemoAccount();

const isRegister = mode === "register";
const action = isRegister ? "註冊" : "登入";
const form = reactive({ account: "", password: "", email: "" });
const { errors, validate } = useFormErrors(form, {
  account: [required("會員帳號")],
  password: [required("密碼"), ...(isRegister ? [minLength(8, "密碼")] : [])],
  email: isRegister ? [required("電子信箱"), emailRule] : [],
});

function enter(name: string) {
  login(name);
  form.password = "";
  return navigateTo("/member");
}
const submit = () => validate() && enter(form.account);
const providers = ["Google", "Facebook"];
</script>

<template>
  <section class="py-[60px] md:px-3 md:py-[100px]">
    <form
      novalidate
      class="mx-auto max-w-[636px] border-y border-primary-300 bg-white px-6 py-[23px] text-neutral-500 md:rounded-xl md:border md:p-[39px]"
      @submit.prevent="submit"
    >
      <h1
        class="mb-6 text-h2-sm font-black text-accent-200 md:mb-10 md:text-h4"
      >
        {{ action }}
      </h1>
      <!-- 設計稿桌面版的欄位與按鈕比分隔線窄 14px；欄位只有手機版是圓角 -->
      <div
        class="mb-6 flex flex-col gap-4 md:mr-3.5 md:mb-10 max-md:[&_input]:rounded-lg"
      >
        <FormField
          id="account"
          v-model="form.account"
          label="會員帳號"
          placeholder="請輸入會員帳號"
          autocomplete="username"
          :error="errors.account"
        />
        <FormField
          id="password"
          v-model="form.password"
          label="密碼"
          type="password"
          placeholder="請輸入密碼"
          :autocomplete="isRegister ? 'new-password' : 'current-password'"
          :error="errors.password"
        />
        <FormField
          v-if="isRegister"
          id="email"
          v-model="form.email"
          label="電子信箱"
          type="email"
          placeholder="請輸入電子信箱"
          autocomplete="email"
          :error="errors.email"
        />
      </div>
      <AtomButton
        type="submit"
        :text="`立即${action}`"
        has-icon
        size="sm"
        class="w-full md:mb-10 md:w-[calc(100%-14px)]"
        :class="isRegister ? 'mb-6' : 'mb-[22px]'"
      />
      <p
        class="flex items-center gap-3 text-fs-1 leading-[22px] font-normal text-neutral-300 before:h-px before:flex-1 before:bg-neutral-200 after:h-px after:flex-1 after:bg-neutral-200 md:mb-10 md:after:basis-[30px]"
        :class="isRegister ? 'mb-6' : 'mb-[22px]'"
      >
        或以其他方式{{ action }}
      </p>
      <div class="mb-6 flex flex-col gap-2 md:mr-3.5 md:mb-10">
        <button
          v-for="provider in providers"
          :key="provider"
          type="button"
          class="flex h-11 cursor-pointer items-center justify-center gap-3 rounded-full bg-neutral-100 text-h6 font-bold whitespace-nowrap text-[#52525b] transition duration-300 hover:bg-neutral-200 active:scale-[0.98]"
          @click="enter(`${provider} 會員`)"
        >
          <img
            :src="`/icons/${provider.toLowerCase()}.svg`"
            alt=""
            width="16"
            height="16"
          />
          <span class="-mr-[0.1em]">使用 {{ provider }} {{ action }}</span>
        </button>
      </div>
      <p
        class="flex items-center justify-center gap-3 text-fs-1 text-neutral-600"
      >
        {{ isRegister ? "已經是會員了？" : "還不是會員？" }}
        <NuxtLink
          :to="isRegister ? '/login' : '/register'"
          class="group text-accent-200 transition duration-300 hover:text-accent-300"
          ><span class="link-underline"
            >點此{{ isRegister ? "登入" : "註冊" }}</span
          ></NuxtLink
        >
      </p>
    </form>
  </section>
</template>
