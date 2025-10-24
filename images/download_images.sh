#!/bin/bash

# Download all Google Images for Café Pause Nevo
cd "$(dirname "$0")/downloaded"

# Array of image URLs from CSV
urls=(
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqty7BdNz7dXjisUL_Mx1jRRFJp8JH3xVeMC-oW0ds_vSJ-zzCLZkeTQ92_iaTNRq_Uo_VV4k5iSSoPeukxSegdlbtAwWKnt_jpfcSyTlwFSdO1Z4THbJ5mylgEvZSV_F6fHNAskA=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4npmbJaUPPE0jZqpxwYddSrepy2OgUJfYnkenyT8fsCmh3LkUSdXXY_iMxBa6y0rgCOILTawDgtTTRKSB11bmAmE15zdNjTBj_hOiXzks5vf5x9sxxGjClVxshDRcqMDGW18Jzze=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nope2H_crGXkEFS7JmWYMNxoeQaLSau04-g4xc9wHgJrngML73G5MewfMsdGnYFRPf3AJHOe_HyfSrdazy0t_x8OBORsara6uazTLRdjN44myK6VL1g4ao33IG67EIRbW-NKY_c=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nreEcsHfsNrWoR46hLgb6DgLWkbMnxpNn6GT1h5zzgZbEVE_MQnpeigUl-DMDE7YXoEW_fLbkrUm3FaqJkippPz3D_A2SF8jGXqRfrmlBY5fzyP3Wt4uFRBpFUhfvz0LducHKIv=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4npXaGu3LywUUjcKTZxkjmRFkn8JYkcfShIxTCk943RgpGPr1NktWSvo6Vka4Ya-jELNGJWsiAHrq1bRT18jYGsF611j_v6AvyKfL0IwtkyB2DZLI1ydGwZeRJZLuTTurP--4RGi=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqmzA-iPOyRCXWJ2u8pLmPHetmwE0_BPxu3rZjjInNfKkX0rfrCSvFsBfF8JSP6kuW6jXSCcQ9aS4_7an84fBhYENN_Ef8VKXbdp56bAiK5m-_zJWxMw9UD1WefsnhRABZg6nr56w=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4npKTsnLhweqTv05H_bnJ75bPXjqsJxOGevwidZz7n8uK-u-U2nVtg4IyqGPm8GJKXGBDDT0eWKYcPIPjCDHGHV5EyPuW_jlgZGFeXx6San5dXcaq0RpM2EwiWoUScfQUdeUD_w=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nrslvTwyPdfhxnLveTDAhKFRuEZh5Oc9FvdtbK9U0_uiognu6ZbbM6PPyxnujtzo6tewccDu19nCN5KlaFzWP4obUVedEAad80B3mHpoEdvkdKCww4sZExGBF_iGwFUvWYhA-Ta=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqJjXY3Mleerzt8LETiZdUd-2tWAQND8uvVah_2t5cepq3njdlh9M2B7YdSQM_jI5CtoGlNcrVti_CTxnXmCClvuQCqIGrV23IXMeYoH5knSgqfMbH3c3QI-U12h9DucXVUAm93cg=w1920-h1080-k-no"
  "https://lh3.googleusercontent.com/gps-cs-s/AC9h4noQl196R2SlYw7CP0i9GvhMF09HQpB2tbz6t6dZ1aLXdxIIj44lTFCVRfjCjoX-jCD9C0K048VZMnkaLxj9qFfAulbfsi_ar1grbk4me-_3Xhu_EYrwvgbdJzdx_Sbw4eNEpWVy=w1920-h1080-k-no"
)

# Download each image
counter=1
for url in "${urls[@]}"; do
  echo "Downloading image $counter..."
  curl -s -o "cafe-image-${counter}.jpg" "$url"
  counter=$((counter + 1))
done

echo "Downloaded ${#urls[@]} images successfully!"
