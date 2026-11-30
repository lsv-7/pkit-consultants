/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Base64 encoded 32x32 emblem icon of the official PK IT Consultants gold monogram
const ICON_BASE64 = "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAJ00lEQVR4nG2XCYxdVRnHf+fc7S0z86bTTunOUkBElgoICEVFQZYSBBFoJJBaxChEILJUFlESCFsKGBBCKGvYCkKFWEoo2IKBlLJEQqEFaaosZaazvzfvvbueY865702n6p25c++bd+85/+/7/t/3/T8hy/O0BhDmj7kItBBgzv9zCPv/nd/Zu0nP2jspkXYJgRQi/zp/kHwzUDq/d6H1nwkE2oKQjmxt1oZlnsyfzbL8OhmjQKJRdhlHguMYEAaA+Zw/qJXGvKraILAA/sdEhJCktTqkya7g2kdnJ9Jx7EJyEhJrsYSomYFKcT1JwQXfVXiBi+N7xKkmziAxuytw2/a3F9CZQiUxxx73bY4+/CA817N2a+MvrXAdwV0PPc+OvmG7YO4V429tLdeJ4vxTZ3DgPl1IBJXOImki+XxrPxs2DfLPYUkt0qgEtNAtD1irBUJrfMfh3tsvZ8lPT4ZCAdyKCSpgvOHy4dtvcMMtD+O4jgWlW3SxgZOCOEwpOCGXXLQXpB7gg1OCru/z+pMbuPuRd9g66jI0nlGP2wAwcZIk1XGuvWYpS845ntrwEGGc8tK6txmrNlBaUSj4PPzMOqIwwu0so9rBbHkvUyDLHo+uHWPuzZ/S2+1y0sJeemd0Qphw+DF70P3sBzR2xKQaMi1yACaCaZJSntLJmSccymhfP0iHJZcs58XVfwNRNDHIdyqVkV1lUrNbi5yTqWjI10wlv723H8KYQw/azkt3HEC5MAqFGlWK9I+Oox3f8kG2Q6CzjI6yj+8KPKHZ/PE2Xnz1XfArEBTzs1A0KYBqRkjpTGSJpYeeDMKh1F2kY1aFdz/OeOu9QZw4JhwdoxalxKnJBG1D6OYv5W+bRVSaolVKFCX4pQJfmz8X1xBRyJwrCAaGRvji088g8JG+nxPU5rjJgjz32+vJwCWKFFE9pJlmjNYTUiUQStsscu2rLfSG0SpL0VlKlil6Ogusf/J6eqb3gvDA9UApRseqrF67kUuvuZvB4SqyEEyUE7N1MzThaRmmBWmc0qzFRJkiTDIbf9mqB+5O+w0Qba23ULQiSxP6BwZywpC7XOiU3Xp7OOe845jV28lJi68lSTNTeRBCE4UpX59fplx0KAYOb20apdGIiUNhPRAnma2CmWqFQGjrvJwHNi6KNE3xHBgaa3DUj660MbWeMq5NE75z9MHcc9OvOXbh/px26jGsfHwNhd5uwsGIM0+bySO/35tit88Tz/exYeMAEt+SNks1WZbtUkGlsdb1XHQYsve86UzpKlkA9WaIijPGGilDtYjhWsxQNWIkEqxa9QpPv/Aa2pcctv/uCCkJx1KOPLzCA8vmUiwp1r3ez9LrtpBkmpFaRpJqOgLJgj0LqHpsDbQADGni0Ro9vRV+d+EpZGlKqeCw8qW3IY7RUQyNCBrmmqDGQ6DA1CmdEEecaWg5s9fuASuvm0dnkLHpgxHOunILcSbAc/nLO01zIckUy34yjUMOmU59pIkUClclKYt++E2u+sXJ7DGrh3LJ56FVb/LYU69QmTGNo761P3m2tnI+TfnewgNY9N2DUNUqL657n1KXy8qrZzKvO2P7F+OcefU2BocVbodjqjfrN2Xc+/I4l53RS0+Qsfa2fVj+516WP/IRrsn/pacfwfzZUxgYq7Psjmd5/JnXEU5gAa1ecYUljY2bVpYjjiGOTlm+Yg1/X/8ez900n8PmwNhQyDk3fsGWT2LcKR5pago0eCWfW5+u82G/4NYLZrNHeYCzFha58wkXt51WxWJAEKacd8ZxbN1eZ8Mbb9tsqI43bJWsN5o2PCZNB4dGeOqFN/nToy+z/MIZnLifpG8w5qL7+1n/VgOvu0Bi2p3JGilIwoxvHDiVc3/QhWMamoQvt48SxhmuDDyuuf05hmox5y8+njlzZvL8imUctugKGo3QdnmTJede+ke2bN6GDHyGRmok9ZBZMzo4+QCXvh0NRFAg8buBxkQ9sE0qUcyaUeC+CyrM6YqQrmDFmkFufWYEKSRSS4e+kYQrb3yYp9dsRAmP6T0dXHbhWYRxgk5jVBrTN9xgx8A4fUNNEu3hd3ezfUfGz+7qoxllhNU69yytcOqJ80hGQxwvFyQ61iw+KmC3YkgjEqx+p8ZFd/bx70FTjYQ1EK8YIJ0Sdz3yklUscRSz/57TKJcKhM0GaRzi+x7CL+IGAcJ1iDON0+Gx4aOMKx8btu251r+D+y7qYdFxs0lHQ4QjbKmbPyWlEWlSpbl/7TjC8wkKNvrYOmDaqnI8RmtNxowSUilZEiN0RhKF9lRKtYSJ8auRGhKlJW6lwOq3Um55YYRy0aO2/UsevmoeCw/vJalGIBXSyjwYDzVjoUQ7woIxP6bD7FR1puJlKUnUtGQz4LI4JIujSe1usoaUZMrB7Qp4YE2D+18dpaPgkPR/xopluzN7RtHqAKOUzPvGCCPZrIBqiSCZf2gvaTZskiURKkvsFnEcEkehTb+dx6TOY0QqEqezwA0ra6zaWCdsZvQk/dz882m4rrDpGMep7QOTurY93IlP9jfvhmkc4wrF1i8GOfFX99iO9uVwhAi8vPXuIoetHkNLiSgEXPzgCHv+tWpLb7HgIHwnJ2kkidNcW7cbnwXQ6twtWYYFEEURlXJAkgm2ftIPng+GfLIlvSeUUGtBezGEMyEJ+HR7ln9nl80ouNrmfGKaZntGaL0qJwwxUqoZEochzTBmj5ndXP3LU5g2s5fKtG5cMyegWsMGWH0y6WyLFZN6Ttmno6dEpafIj79TZt/dJGGsLA+iJCdkm1JCdsy1g5DnCOJGlXuvW8ziRUfz1Y5huiqd9A83bbd8du37/OH25yh1l/N5oK16rBLK1Y1heziecfnpXZy4oGRjPjWIGRtP6CoK/jHocfGDNWuEpbg2ROyYmyeV1IgsYXaPwz3XL+GoQ/ezoiEIPHzfZaSecOTZt7Ht8wFKBX/CBAPAqFuTUnGkmT/H5bVruyk5yrq8ESriRLOt7vKbR6ts/leK58uJCUkUKnO1ib2pzwVP4OiEqSU4+5QjWHDwvpQCB9+TVLoCXnl1Ix9u3sq0qZ0UAh/H9WiGCaPVkGoj5avhhAV7OZxwsMtQXVsiGgJ+0p+xamPEV0NGe0iMgFJtAG7HHG00gZ3nJASuxJWKNGpa8hQ9QcGTVi33VEp0dQYEvovvuQjp2NjWGgm1pqIeKUbHY4aria2URowYOacyYT3peA5pZsLVFrEgRGlOPhy3plhzmmHSdU0t1/l02xq9TMWcGKWNfGtNucpWxZZFIudCWynnUle0nmsnfSsF2qLU0smOWXnqmJlDJYbx+YJt9u8yLU8a09t3JsUMCPN+zvVc9f3X/N1KzxzEfwAvjva9tPzY1QAAAABJRU5ErkJggg==";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#071326",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <img
          src={`data:image/png;base64,${ICON_BASE64}`}
          alt="PK IT"
          width="32"
          height="32"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
