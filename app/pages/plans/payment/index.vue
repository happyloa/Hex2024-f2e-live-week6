<script setup lang="ts">
import { formatPrice, resolveOrder } from "~/data/plans";

usePageSeo("付款");

const query = useHydratedQuery();
const order = computed(() =>
  resolveOrder(query.value.plan, query.value.billing),
);

const form = reactive({
  name: "",
  password: "",
  email: "",
  "card-number": "",
  "expiry-date": "",
  cvv: "",
});
const rememberMe = ref(false);
const rememberCard = ref(false);
const payByCard = ref(true);

const { errors, validate } = useFormErrors(form, {
  name: [required("姓名")],
  password: [required("密碼"), minLength(8, "密碼")],
  email: [required("電子信箱"), emailRule],
  "card-number": [
    required("信用卡號碼"),
    pattern(/^(\d{4} ?){4}$/, "請輸入 16 位數字"),
  ],
  "expiry-date": [
    required("過期日"),
    pattern(/^(0[1-9]|1[0-2])\/\d{2}$/, "格式為 MM/YY"),
  ],
  cvv: [required("認證碼"), pattern(/^\d{3}$/, "請輸入 3 位數字")],
});

const digits = (value: string, length: number) =>
  value.replace(/\D/g, "").slice(0, length);
watch(
  () => form["card-number"],
  (value) => {
    form["card-number"] = digits(value, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  },
);
watch(
  () => form["expiry-date"],
  (value) => {
    form["expiry-date"] = digits(value, 4).replace(/(\d{2})(?=\d)/, "$1/");
  },
);
watch(
  () => form.cvv,
  (value) => {
    form.cvv = digits(value, 3);
  },
);

const coupon = ref("");
const couponMessage = ref("");
function applyCoupon() {
  couponMessage.value = coupon.value.trim()
    ? "查無此折扣碼，請確認後再試一次。"
    : "請輸入折扣碼";
}

/** 展示用流程：表單內容不會送出或儲存 */
const submit = () =>
  validate() &&
  navigateTo({ path: "/plans/payment/completed", query: order.value.query });

const cardClass =
  "rounded-xl border border-primary-300 bg-white p-[23px] md:p-[39px]";
const amountClass =
  "font-newsreader text-base leading-5 tracking-widest -mr-[0.1em] md:relative md:-top-px md:text-xl md:leading-6";
</script>

<template>
  <section class="px-3 pt-[30px] pb-[58px] md:pt-[70px] md:pb-[100px]">
    <div class="mx-auto max-w-[1296px]">
      <AtomBreadcrumb
        :items="[{ title: '訂閱方案', to: '/plans' }, { title: '付款' }]"
        class="mb-[23px] md:mb-7"
      />
      <h1
        class="mb-10 text-h1-sm font-black text-neutral-500 md:mb-12 md:text-h1"
      >
        付款
      </h1>
      <form
        novalidate
        class="grid items-start gap-6 text-neutral-500 lg:grid-cols-[minmax(0,746fr)_minmax(0,526fr)] [&_label.block]:mb-3"
        @submit.prevent="submit"
      >
        <div class="flex flex-col gap-6">
          <div :class="cardClass">
            <h2 class="mb-6 text-h5 font-black text-black md:mb-10 md:text-h4">
              購買人
            </h2>
            <div class="mb-6 flex flex-col gap-4">
              <FormField
                id="name"
                v-model="form.name"
                label="姓名"
                placeholder="請輸入姓名"
                autocomplete="name"
                :error="errors.name"
              />
              <FormField
                id="password"
                v-model="form.password"
                label="密碼"
                type="password"
                placeholder="請輸入密碼"
                autocomplete="new-password"
                :error="errors.password"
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
            </div>
            <FormCheck
              id="remember-me"
              v-model="rememberMe"
              label="記住我的資訊"
            />
          </div>
          <div :class="cardClass">
            <h2 class="mb-6 text-h5 font-black text-black md:mb-10 md:text-h4">
              付款方式
            </h2>
            <fieldset class="mb-6 md:mb-10">
              <legend
                class="mb-1 font-newsreader leading-5 font-bold tracking-widest md:mb-4"
              >
                Pay With
              </legend>
              <FormCheck
                id="credit-card"
                v-model="payByCard"
                label="信用卡"
                type="radio"
              />
            </fieldset>
            <div class="mb-6 grid grid-cols-2 gap-6">
              <FormField
                id="card-number"
                v-model="form['card-number']"
                label="信用卡號碼"
                placeholder="1234 5678 1234 5678"
                autocomplete="cc-number"
                inputmode="numeric"
                class="col-span-2 [&_input]:placeholder:tracking-[0.067em]"
                :error="errors['card-number']"
              />
              <FormField
                id="expiry-date"
                v-model="form['expiry-date']"
                label="過期日"
                placeholder="MM/YY"
                autocomplete="cc-exp"
                inputmode="numeric"
                :error="errors['expiry-date']"
              />
              <FormField
                id="cvv"
                v-model="form.cvv"
                label="認證碼"
                placeholder="CVV"
                autocomplete="cc-csc"
                inputmode="numeric"
                :error="errors.cvv"
              />
            </div>
            <FormCheck
              id="remember-card"
              v-model="rememberCard"
              label="記住卡片資訊"
            />
          </div>
        </div>
        <aside
          class="flex flex-col gap-6 rounded-xl border border-accent-200 bg-white p-[23px] md:gap-10 md:p-[39px] lg:sticky lg:top-[148px] [&_label]:text-[#52525b]"
        >
          <h2 class="text-h5 font-black text-accent-200 md:text-h4">
            訂單資訊
          </h2>
          <div class="border-y border-neutral-200 pt-6 pb-[22px]">
            <div
              class="mb-3 flex items-center justify-between gap-3 font-black text-[#09090b]"
            >
              <h3 class="text-h6 leading-5 font-bold md:text-h5 md:font-black">
                {{ order.plan.name }}方案
              </h3>
              <span class="font-bold lg:mr-[19px]" :class="amountClass">{{
                formatPrice(order.total)
              }}</span>
            </div>
            <p class="text-h6 leading-5 font-bold text-neutral-300">
              {{ order.billingLabel }}
            </p>
          </div>
          <div>
            <div class="flex items-end gap-3">
              <FormField
                id="coupon"
                v-model="coupon"
                label="折扣碼"
                placeholder="請輸入折扣碼"
                class="min-w-0 flex-1"
                @keydown.enter.prevent="applyCoupon"
              />
              <AtomButton
                intent="gray"
                size="sm"
                text="套用"
                class="max-md:px-4! md:px-5!"
                @click="applyCoupon"
              />
            </div>
            <p
              role="status"
              class="text-sm tracking-wider text-special-danger"
              :class="couponMessage && 'mt-2'"
            >
              {{ couponMessage }}
            </p>
          </div>
          <dl
            class="flex flex-col gap-3 border-y border-neutral-200 pt-6 pb-[22px] text-h6 leading-5 font-bold text-[#52525b] md:leading-6"
          >
            <div class="flex items-center justify-between gap-3">
              <dt>小計</dt>
              <dd :class="amountClass">{{ formatPrice(order.total) }}</dd>
            </div>
            <div class="flex items-center justify-between gap-3">
              <dt>折扣</dt>
              <dd :class="amountClass">0</dd>
            </div>
          </dl>
          <p class="flex items-start justify-between gap-3 font-bold">
            <span class="text-h6 text-[#52525b]">總計</span>
            <span
              class="-mr-[0.1em] font-newsreader text-2xl leading-[29px] tracking-widest text-[#09090b] md:relative md:-top-px md:text-[1.75rem] md:leading-[34px]"
              >{{ formatPrice(order.total) }}</span
            >
          </p>
          <AtomButton
            type="submit"
            text="立即付款"
            has-icon
            class="md:h-[58px]"
          />
        </aside>
      </form>
    </div>
  </section>
</template>
